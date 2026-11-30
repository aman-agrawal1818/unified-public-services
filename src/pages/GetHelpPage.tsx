import { useEffect, useMemo, useRef, useState } from 'react';
import { Send, AlertTriangle, Info } from 'lucide-react';
import { MessageRow, UserMessage, AssistantMessage } from '@/components/AssistantMessage';
import { VoiceOrb, StatusPill, SpeakToggleButton } from '@/components/VoiceOrb';
import { useVoiceInput, useSpeechOutput } from '@/hooks/useVoice';
import { followUpResponse, helpResponse } from '@/engine/assistant';
import { INSTITUTIONS } from '@/data/institutions';
import { makeMessage } from '@/lib/storage';
import { useApp } from '@/state/AppContext';
import type { ChatMessage, Service } from '@/data/types';
import { uid } from '@/lib/storage';

const SAMPLES_EN = [
  'I have a Sukanya Samriddhi Yojana form from the Post Office. How do I fill it?',
  'How do I apply for a new electricity connection?',
  'What documents do I need for a driving licence?',
  'My property tax bill seems wrong. What can I do?',
];
const SAMPLES_HI = [
  'मेरे पास डाकघर का सुकन्या समृद्धि फॉर्म है, भरना कैसे है?',
  'नया बिजली कनेक्शन कैसे लें?',
  'ड्राइविंग लाइसेंस के लिए कौन से कागज़ चाहिए?',
  'मेरा प्रॉपर्टी टैक्स बिल गलत है।',
];

const INTRO_EN =
  'Namaste. Describe what you need help with — a form, a service, a procedure — and I will identify the right institution and walk you through it step by step. You can speak or type.';
const INTRO_HI =
  'नमस्ते। बताइए किस बात में मदद चाहिए — कोई फॉर्म, सेवा या प्रक्रिया। मैं सही विभाग पहचानकर कदम दर कदम मार्गदर्शन करूंगा। आप बोल सकते हैं या लिख सकते हैं।';

export default function GetHelpPage() {
  const { lang, autoSpeak, setAutoSpeak, addEntry } = useApp();
  const voice = useVoiceInput(lang === 'hi' ? 'hi-IN' : 'en-IN');
  const tts = useSpeechOutput(lang === 'hi' ? 'hi' : 'en');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [processing, setProcessing] = useState(false);
  const lastAssistant = useRef('');
  const scroller = useRef<HTMLDivElement>(null);
  const sessionRef = useRef(uid());
  const savedRef = useRef(false);

  const intro = useMemo(() => makeMessage('assistant', lang === 'hi' ? INTRO_HI : INTRO_EN), [lang]);

  useEffect(() => {
    setMessages([intro]);
    savedRef.current = false;
  }, [intro]);

  useEffect(() => {
    scroller.current?.scrollTo({ top: scroller.current.scrollHeight, behavior: 'smooth' });
  }, [messages, processing]);

  const respond = (userText: string, userMsg: ChatMessage) => {
    setProcessing(true);
    setMessages((prev) => [...prev, userMsg]);

    // Simulated thinking delay so states are perceivable; engine is local.
    window.setTimeout(() => {
      const ctx = resolveCtx(messages);
      const hasContext = ctx.institutionId !== null;
      const result = hasContext
        ? followUpResponse(userText, ctx, lang)
        : helpResponse(userText, lang);
      const reply = makeMessage('assistant', result.text, result.meta);
      lastAssistant.current = result.text;
      setMessages((prev) => [...prev, reply]);
      setProcessing(false);
      if (autoSpeak) tts.speak(result.text);

      // Save session to demo history once there is a real exchange
      if (!savedRef.current && result.meta?.institutionId) {
        savedRef.current = true;
        const inst = INSTITUTIONS.find((i) => i.id === result.meta!.institutionId);
        addEntry({
          id: sessionRef.current,
          kind: 'help',
          title: userText.slice(0, 70),
          institutionId: result.meta.institutionId,
          institutionName: inst?.name ?? result.meta.institutionId,
          excerpt: result.text.replace(/\*\*/g, '').slice(0, 120),
          messages: [...messages, userMsg, reply],
          ts: Date.now(),
        });
      }
    }, 700 + Math.random() * 500);
  };

  const submit = (text: string) => {
    const clean = text.trim();
    if (!clean || processing) return;
    respond(clean, makeMessage('user', clean));
  };

  const onVoiceFinal = (text: string) => submit(text);

  const voiceState = voice.state === 'listening' ? 'listening' : processing ? 'processing' : tts.speaking ? 'speaking' : 'idle';

  return (
    <div className="container-page py-10">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow mb-2">Get Help</p>
          <h1 className="display-heading text-3xl text-ivory-50 sm:text-4xl">
            {lang === 'hi' ? 'बातचीत से समाधान' : 'Explain it. We will guide you.'}
          </h1>
          <p className="mt-2 max-w-xl text-sm text-ivory-300/75 leading-relaxed">
            {lang === 'hi'
              ? 'वॉइस या टेक्स्ट से बताएं क्या ज़रूरत है — इंस्टीट्यूट, प्रक्रिया और दस्तावेज़ अपने आप पहचाने जाएंगे।'
              : 'Voice or text — the assistant identifies the institution, procedure, documents and next steps for you.'}
          </p>
        </div>
        <StatusPill state={voiceState} />
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_300px]">
        {/* Conversation panel */}
        <div className="surface-elevated flex min-h-[60vh] flex-col rounded-3xl">
          <div ref={scroller} className="flex-1 space-y-5 overflow-y-auto p-5 sm:p-7" style={{ maxHeight: '56vh' }}>
            {messages.map((m) => (
              <MessageRow key={m.id} role={m.role}>
                {m.role === 'user' ? (
                  <UserMessage text={m.text} />
                ) : (
                  <AssistantMessage
                    text={m.text}
                    meta={m.meta}
                    onQuickReply={(q) => {
                      if (/complain|shikayat/i.test(q)) {
                        window.location.href = '/complaint';
                      } else {
                        submit(q);
                      }
                    }}
                  />
                )}
              </MessageRow>
            ))}
            {processing && (
              <div className="flex items-center gap-2 px-2 text-xs text-copper-300 animate-pulse">
                <span className="h-1.5 w-1.5 rounded-full bg-copper-400" />
                {lang === 'hi' ? 'प्रोसेसिंग…' : 'Processing…'}
              </div>
            )}
          </div>

          {voice.error && (
            <div className="mx-5 mb-3 flex items-start gap-2 rounded-xl border border-copper-700/50 bg-copper-900/20 px-4 py-3 text-xs text-copper-200">
              <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
              {voice.error}
            </div>
          )}

          {/* Composer */}
          <div className="border-t border-charcoal-700/60 p-4 sm:p-5">
            <div className="flex items-end gap-3">
              <div className="relative flex-1">
                <input
                  className="input-field pr-24"
                  placeholder={voice.interim || (lang === 'hi' ? 'अपनी बात लिखें…' : 'Type your question…')}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && submit(input)}
                  disabled={processing}
                />
                {voice.interim && (
                  <span className="pointer-events-none absolute inset-y-0 right-4 hidden items-center font-mono text-[10px] uppercase tracking-widest text-emerald-400 sm:flex">
                    hearing…
                  </span>
                )}
              </div>
              <button
                onClick={() => submit(input)}
                disabled={!input.trim() || processing}
                className="btn-primary !px-5"
                aria-label="Send"
              >
                <Send className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
              <VoiceOrb
                state={voiceState}
                onStart={() => voice.start(onVoiceFinal)}
                onStop={voice.stop}
                disabled={processing}
                label={voiceState === 'listening' ? (lang === 'hi' ? 'सुन रहा हूँ…' : 'Listening…') : undefined}
              />
              <div className="flex flex-col items-center gap-3 sm:items-end">
                <SpeakToggleButton
                  speaking={tts.speaking}
                  onToggle={() => (tts.speaking ? tts.stopSpeaking() : tts.speak(lastAssistant.current))}
                  autoSpeak={autoSpeak}
                  onAutoSpeakChange={setAutoSpeak}
                />
                <div className="flex flex-wrap justify-center gap-2">
                  {(lang === 'hi' ? SAMPLES_HI : SAMPLES_EN).map((s) => (
                    <button
                      key={s}
                      onClick={() => submit(s)}
                      disabled={processing}
                      className="rounded-full border border-charcoal-600/70 px-3 py-1.5 text-[11px] text-ivory-300/80 transition-colors hover:border-copper-500/60 hover:text-copper-300 disabled:opacity-40"
                    >
                      {s.length > 42 ? `${s.slice(0, 42)}…` : s}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {!voice.supported && (
              <p className="mt-4 flex items-center gap-2 text-[11px] text-ivory-300/60">
                <Info className="h-3.5 w-3.5 text-copper-400" />
                Voice input needs a Chromium browser (Chrome, Edge) or Safari. Text input works everywhere.
              </p>
            )}
          </div>
        </div>

        {/* Side rail */}
        <aside className="flex flex-col gap-4">
          <div className="surface rounded-3xl p-5">
            <h3 className="font-display text-base text-ivory-100">How this works</h3>
            <ul className="mt-3 space-y-2.5 text-[13px] leading-relaxed text-ivory-300/80">
              <li className="flex gap-2"><span className="text-copper-400">1.</span> Describe your need in one sentence.</li>
              <li className="flex gap-2"><span className="text-copper-400">2.</span> The engine matches it to an institution and service.</li>
              <li className="flex gap-2"><span className="text-copper-400">3.</span> Ask follow-ups — documents, eligibility, next steps.</li>
            </ul>
            <p className="mt-4 border-t border-charcoal-700/50 pt-3 text-[11px] leading-relaxed text-ivory-300/55">
              Demo note: replies come from a local rule-based engine bundled with the app, not a live AI model. No data
              leaves your device.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}

/** Derive conversation context (last identified institution + service). */
function resolveCtx(messages: ChatMessage[]): { institutionId: string | null; service: Service | null } {
  for (let i = messages.length - 1; i >= 0; i--) {
    const m = messages[i];
    if (m.role === 'assistant' && m.meta?.institutionId) {
      return { institutionId: m.meta.institutionId, service: null };
    }
  }
  return { institutionId: null, service: null };
}
