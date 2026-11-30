import { useEffect, useMemo, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Send, AlertTriangle, Info, Mic, FileText } from 'lucide-react';
import { MessageRow, UserMessage, AssistantMessage } from '@/components/AssistantMessage';
import { VoiceOrb, StatusPill, SpeakToggleButton } from '@/components/VoiceOrb';
import { useVoiceInput, useSpeechOutput } from '@/hooks/useVoice';
import { followUpResponse, helpResponse } from '@/engine/assistant';
import { INSTITUTIONS } from '@/data/institutions';
import { makeMessage, uid } from '@/lib/storage';
import { useApp } from '@/state/AppContext';
import type { ChatMessage, Service } from '@/data/types';

const INTRO_EN =
  'Ask me anything about public services — no need to pick an institution first. Describe your requirement and I will identify it, then guide you to Get Help or a complaint if needed.';
const INTRO_HI =
  'बिना कोई विभाग चुने कुछ भी पूछें — अपनी ज़रूरत बताइए, मैं उसे पहचानकर सहायता या शिकायत के लिए मार्गदर्शन करूंगा।';

export default function AssistantPage() {
  const { lang, autoSpeak, setAutoSpeak } = useApp();
  const voice = useVoiceInput(lang === 'hi' ? 'hi-IN' : 'en-IN');
  const tts = useSpeechOutput(lang === 'hi' ? 'hi' : 'en');
  const t = (en: string, hi: string) => (lang === 'hi' ? hi : en);
  const navigate = useNavigate();
  const location = useLocation();

  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [processing, setProcessing] = useState(false);
  const lastReply = useRef('');
  const scroller = useRef<HTMLDivElement>(null);

  const intro = useMemo(() => makeMessage('assistant', t(INTRO_EN, INTRO_HI)), [lang]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => setMessages([intro]), [intro]);

  useEffect(() => {
    scroller.current?.scrollTo({ top: scroller.current.scrollHeight, behavior: 'smooth' });
  }, [messages, processing]);

  // Pre-seeded context from "Get Help with X" buttons
  const preset = (location.state as { institutionId?: string } | null)?.institutionId;

  useEffect(() => {
    if (preset && messages.length <= 1) {
      const inst = INSTITUTIONS.find((i) => i.id === preset);
      if (inst) {
        setInput(inst.name);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [preset]);

  const respond = (text: string) => {
    setProcessing(true);
    setMessages((prev) => [...prev, makeMessage('user', text)]);
    window.setTimeout(() => {
      const ctx: { institutionId: string | null; service: Service | null } = { institutionId: null, service: null };
      for (let i = messages.length - 1; i >= 0; i--) {
        const m = messages[i];
        if (m.role === 'assistant' && m.meta?.institutionId) {
          ctx.institutionId = m.meta.institutionId;
          break;
        }
      }
      const result = ctx.institutionId ? followUpResponse(text, ctx, lang) : helpResponse(text, lang);
      const reply = makeMessage('assistant', result.text, result.meta);
      lastReply.current = result.text;
      setMessages((prev) => [...prev, reply]);
      setProcessing(false);
      if (autoSpeak) tts.speak(result.text);
    }, 650 + Math.random() * 450);
  };

  const submit = (text: string) => {
    const clean = text.trim();
    if (!clean || processing) return;
    setInput('');
    respond(clean);
  };

  const voiceState = voice.state === 'listening' ? 'listening' : processing ? 'processing' : tts.speaking ? 'speaking' : 'idle';

  const detectAndRoute = () => {
    const text = input.trim() || lastReply.current;
    if (!text) return;
    if (/complain|shikayat|problem|wrong|not working/i.test(text)) navigate('/complaint');
    else navigate('/get-help');
  };

  return (
    <div className="container-page py-10">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow mb-2">Universal Assistant</p>
          <h1 className="display-heading text-3xl text-ivory-50 sm:text-4xl">{t('Just say it.', 'बस कह दीजिए।')}</h1>
        </div>
        <StatusPill state={voiceState} />
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_300px]">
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
                      if (/complain|shikayat/i.test(q)) navigate('/complaint');
                      else submit(q);
                    }}
                  />
                )}
              </MessageRow>
            ))}
            {processing && (
              <div className="flex items-center gap-2 px-2 text-xs text-copper-300 animate-pulse">
                <span className="h-1.5 w-1.5 rounded-full bg-copper-400" />
                {t('Processing…', 'प्रोसेसिंग…')}
              </div>
            )}
          </div>

          {voice.error && (
            <div className="mx-5 mb-3 flex items-start gap-2 rounded-xl border border-copper-700/50 bg-copper-900/20 px-4 py-3 text-xs text-copper-200">
              <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
              {voice.error}
            </div>
          )}

          <div className="border-t border-charcoal-700/60 p-4 sm:p-5">
            <div className="flex items-end gap-3">
              <input
                className="input-field"
                placeholder={voice.interim || t('Type or speak your question…', 'प्रश्न लिखें या बोलें…')}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && submit(input)}
                disabled={processing}
              />
              <button onClick={() => submit(input)} disabled={!input.trim() || processing} className="btn-primary !px-5" aria-label="Send">
                <Send className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
              <VoiceOrb
                state={voiceState}
                onStart={() => voice.start((text) => submit(text))}
                onStop={voice.stop}
                disabled={processing}
                label={voiceState === 'listening' ? t('Listening…', 'सुन रहा हूँ…') : undefined}
              />
              <div className="flex flex-col items-center gap-3 sm:items-end">
                <SpeakToggleButton
                  speaking={tts.speaking}
                  onToggle={() => (tts.speaking ? tts.stopSpeaking() : tts.speak(lastReply.current))}
                  autoSpeak={autoSpeak}
                  onAutoSpeakChange={setAutoSpeak}
                />
                <div className="flex gap-2">
                  <button onClick={detectAndRoute} className="btn-copper !py-2 !text-xs">
                    <Mic className="h-3.5 w-3.5" /> {t('Continue in Get Help', 'सहायता में जारी रखें')}
                  </button>
                  <button onClick={() => navigate('/complaint')} className="btn-ghost !py-2 !text-xs">
                    <FileText className="h-3.5 w-3.5" /> {t('Complaint', 'शिकायत')}
                  </button>
                </div>
              </div>
            </div>

            {!voice.supported && (
              <p className="mt-4 flex items-center gap-2 text-[11px] text-ivory-300/60">
                <Info className="h-3.5 w-3.5 text-copper-400" />
                {t('Voice input needs Chrome, Edge or Safari. Text input works everywhere.', 'वॉइस इनपुट के लिए Chrome/Edge/Safari चाहिए। टेक्स्ट हर जगह काम करता है।')}
              </p>
            )}
          </div>
        </div>

        <aside className="surface rounded-3xl p-5 self-start">
          <h3 className="font-display text-base text-ivory-100">{t('Or pick an institution yourself', 'या स्वयं विभाग चुनें')}</h3>
          <p className="mt-1.5 text-[11px] text-ivory-300/60">{t('Manual selection is always available.', 'मैन्युअल चयन सदैव उपलब्ध है।')}</p>
          <div className="mt-4 grid gap-1.5">
            {INSTITUTIONS.map((inst) => (
              <button
                key={inst.id}
                onClick={() => setInput(inst.name)}
                className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-left text-[13px] text-ivory-300/85 transition-colors hover:bg-charcoal-800 hover:text-ivory-100"
              >
                <span className={`h-1.5 w-1.5 rounded-full ${inst.accent.replace('text-', 'bg-')}`} />
                {inst.shortName}
              </button>
            ))}
          </div>
        </aside>
      </div>
    </div>
  );
}
