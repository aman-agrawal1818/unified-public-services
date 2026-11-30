import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Send, AlertTriangle, Info, Pencil, CheckCircle2, ExternalLink, ChevronDown } from 'lucide-react';
import { MessageRow, UserMessage, AssistantMessage } from '@/components/AssistantMessage';
import { VoiceOrb, StatusPill, SpeakToggleButton } from '@/components/VoiceOrb';
import { useVoiceInput, useSpeechOutput } from '@/hooks/useVoice';
import { identifyIntent } from '@/engine/assistant';
import { getInstitution, INSTITUTIONS } from '@/data/institutions';
import { makeMessage, loadDraft, saveDraft, uid } from '@/lib/storage';
import { useApp } from '@/state/AppContext';
import type { ChatMessage, ComplaintDraft } from '@/data/types';

const INTRO_EN =
  'Tell me what went wrong — a missed delivery, a wrong bill, a delayed certificate — and I will identify the likely department and prepare an editable complaint summary. Nothing is submitted automatically.';
const INTRO_HI =
  'बताइए क्या समस्या है — डिलीवरी नहीं मिली, बिल गलत है, प्रमाणपत्र में देरी — मैं विभाग पहचानकर संपादन योग्य शिकायत सारांश तैयार करूंगा। कुछ भी स्वतः जमा नहीं होता।';

const FIELD_LABELS = {
  date: { en: 'Date of incident', hi: 'घटना की तारीख' },
  time: { en: 'Approx. time', hi: 'अनुमानित समय' },
  location: { en: 'Place / office / transaction no.', hi: 'स्थान / कार्यालय / लेनदेन सं.' },
  severity: { en: 'Severity', hi: 'गंभीरता' },
  description: { en: 'Complaint description', hi: 'शिकायत का विवरण' },
} as const;

export default function ComplaintPage() {
  const { lang, autoSpeak, setAutoSpeak, addEntry } = useApp();
  const voice = useVoiceInput(lang === 'hi' ? 'hi-IN' : 'en-IN');
  const tts = useSpeechOutput(lang === 'hi' ? 'hi' : 'en');
  const t = (o: { en: string; hi: string }) => (lang === 'hi' ? o.hi : o.en);

  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [processing, setProcessing] = useState(false);
  const [draft, setDraft] = useState<ComplaintDraft | null>(null);
  const [confirmed, setConfirmed] = useState(false);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const scroller = useRef<HTMLDivElement>(null);
  const savedRef = useRef(false);

  useEffect(() => {
    const d = loadDraft();
    if (d) {
      setDraft(d);
      setMessages([
        makeMessage('assistant', t({
          en: 'You have an unfinished complaint draft. Review it below, edit freely, and confirm when ready.',
          hi: 'आपका अधूरा शिकायत ड्राफ्ट मिला। नीचे समीक्षा करें, संपादित करें, और तैयार होने पर पुष्टि करें।',
        })),
      ]);
    } else {
      setMessages([makeMessage('assistant', t({ en: INTRO_EN, hi: INTRO_HI }))]);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang]);

  useEffect(() => {
    scroller.current?.scrollTo({ top: scroller.current.scrollHeight, behavior: 'smooth' });
  }, [messages, processing]);

  const processComplaint = (userText: string, userMsg: ChatMessage) => {
    setMessages((prev) => [...prev, userMsg]);
    setProcessing(true);
    window.setTimeout(() => {
      const intent = identifyIntent(userText);
      const inst = getInstitution(intent.institutionId);
      const newDraft: ComplaintDraft = {
        id: uid(),
        institutionId: inst?.id ?? null,
        department: inst?.name ?? (lang === 'hi' ? 'अज्ञात विभाग' : 'Undetermined department'),
        description: userText,
        date: new Date().toISOString().slice(0, 10),
        time: new Date().toTimeString().slice(0, 5),
        location: '',
        severity: /urgent|emergency|jaldi|turant|leak|contaminated/i.test(userText) ? 'high' : 'medium',
      };
      setDraft(newDraft);
      saveDraft(newDraft);

      const reply = makeMessage(
        'assistant',
        inst
          ? lang === 'hi'
            ? `यह शिकायत संभवतः **${inst.name}** के क्षेत्राधिकार में आती है। मैंने एक सारांश तैयार किया है — इसे नीचे संपादित करें और पुष्टि करें।`
            : `This likely falls under the **${inst.name}**. I have prepared a summary below — please edit it and confirm.`
          : lang === 'hi'
            ? 'विभाग स्पष्ट नहीं है। नीचे सारांश संपादित करें और विवरण जोड़ें — जिससे सही विभाग तय हो सके।'
            : 'I could not confidently identify the department. Edit the summary below and add details so the right desk can be chosen.',
        { institutionId: inst?.id },
      );
      setMessages((prev) => [...prev, reply]);
      setProcessing(false);
      setConfirmed(false);
      if (autoSpeak) tts.speak(reply.text);
    }, 800);
  };

  const updateDraft = (patch: Partial<ComplaintDraft>) => {
    setDraft((d) => {
      if (!d) return d;
      const next = { ...d, ...patch };
      saveDraft(next);
      return next;
    });
  };

  const confirmDraft = () => {
    if (!draft) return;
    const finalDraft = { ...draft };
    saveDraft(null);
    setConfirmed(true);
    if (!savedRef.current) {
      savedRef.current = true;
      addEntry({
        id: finalDraft.id,
        kind: 'complaint',
        title: finalDraft.description.slice(0, 70),
        institutionId: finalDraft.institutionId,
        institutionName: finalDraft.department,
        excerpt: finalDraft.description.slice(0, 120),
        complaint: finalDraft,
        ts: Date.now(),
      });
    }
  };

  const reset = () => {
    setDraft(null);
    setConfirmed(false);
    savedRef.current = false;
    setMessages([makeMessage('assistant', t({ en: INTRO_EN, hi: INTRO_HI }))]);
  };

  const voiceState = voice.state === 'listening' ? 'listening' : processing ? 'processing' : tts.speaking ? 'speaking' : 'idle';
  const inst = getInstitution(draft?.institutionId);

  const submissionGuidance = inst
    ? [
        {
          label: t({ en: 'Where to submit', hi: 'कहाँ जमा करें' }),
          body:
            lang === 'hi'
              ? `${inst.name} के क्षेत्रीय कार्यालय में लिखित शिकायत प्रस्तुत करें, या संबंधित राज्य के ऑनलाइन शिकायत पोर्टल का उपयोग करें।`
              : `Present this summary in writing at your nearest ${inst.name} office, or use the official online grievance portal for your state. Ask for a complaint/acknowledgement number.`,
        },
        {
          label: t({ en: 'Attach copies of', hi: 'प्रतिलिपियाँ संलग्न करें' }),
          body: t({
            en: 'Any receipts, bills, booking numbers, photos or the acknowledgement you already have. Never hand over original documents.',
            hi: 'रसीदें, बिल, बुकिंग नंबर, फोटो या उपलब्ध पावती। मूल दस्तावेज़ कभी न दें।',
          }),
        },
        {
          label: t({ en: 'If unresolved', hi: 'यदि समाधान न मिले' }),
          body: t({
            en: 'Escalate to the district grievance cell, or use the central CPGRAMS portal (pgportal.gov.in) for most departments.',
            hi: 'जिला शिकायत सेल में अपील करें, या अधिकांश विभागों के लिए CPGRAMS (pgportal.gov.in) का उपयोग करें।',
          }),
        },
      ]
    : [
        {
          label: t({ en: 'Identify the desk', hi: 'विभाग पहचानें' }),
          body: t({
            en: 'Add more details above (which office, which service) so the right department can be identified before submitting.',
            hi: 'सही विभाग तय करने के लिए ऊपर अधिक विवरण जोड़ें (कौन सा कार्यालय, कौन सी सेवा)।',
          }),
        },
        {
          label: t({ en: 'General escalation', hi: 'सामान्य विकल्प' }),
          body: t({
            en: 'CPGRAMS (pgportal.gov.in) accepts grievances for most central and state departments with a tracking ID.',
            hi: 'CPGRAMS (pgportal.gov.in) अधिकांश विभागों के लिए ट्रैकिंग आईडी के साथ शिकायतें स्वीकार करता है।',
          }),
        },
      ];

  return (
    <div className="container-page py-10">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow mb-2">{t({ en: 'Raise a Complaint', hi: 'शिकायत दर्ज करें' })}</p>
          <h1 className="display-heading text-3xl text-ivory-50 sm:text-4xl">
            {t({ en: 'Prepare a complaint the office will accept.', hi: 'ऐसी शिकायत तैयार करें जो कार्यालय स्वीकारे।' })}
          </h1>
        </div>
        <StatusPill state={voiceState} />
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_1fr]">
        {/* Conversation */}
        <div className="surface-elevated flex flex-col rounded-3xl">
          <div ref={scroller} className="flex-1 space-y-5 overflow-y-auto p-5 sm:p-7" style={{ maxHeight: '48vh' }}>
            {messages.map((m) => (
              <MessageRow key={m.id} role={m.role}>
                {m.role === 'user' ? (
                  <UserMessage text={m.text} />
                ) : (
                  <AssistantMessage text={m.text} meta={m.meta} />
                )}
              </MessageRow>
            ))}
            {processing && (
              <div className="flex items-center gap-2 px-2 text-xs text-copper-300 animate-pulse">
                <span className="h-1.5 w-1.5 rounded-full bg-copper-400" />
                {t({ en: 'Preparing summary…', hi: 'सारांश तैयार हो रहा है…' })}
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
                placeholder={voice.interim || t({ en: 'Describe the problem…', hi: 'समस्या बताएं…' })}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && input.trim() && !processing) {
                    processComplaint(input.trim(), makeMessage('user', input.trim()));
                    setInput('');
                  }
                }}
                disabled={processing}
              />
              <button
                onClick={() => {
                  if (input.trim() && !processing) {
                    processComplaint(input.trim(), makeMessage('user', input.trim()));
                    setInput('');
                  }
                }}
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
                onStart={() => voice.start((text) => processComplaint(text, makeMessage('user', text)))}
                onStop={voice.stop}
                disabled={processing}
                label={voiceState === 'listening' ? t({ en: 'Listening…', hi: 'सुन रहा हूँ…' }) : undefined}
              />
              <SpeakToggleButton
                speaking={tts.speaking}
                onToggle={() => (tts.speaking ? tts.stopSpeaking() : tts.speak(messages[messages.length - 1]?.text ?? ''))}
                autoSpeak={autoSpeak}
                onAutoSpeakChange={setAutoSpeak}
              />
            </div>
          </div>
        </div>

        {/* Summary panel */}
        <div className="flex flex-col gap-5">
          <div className="surface-elevated rounded-3xl p-6">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-display text-lg text-ivory-50">{t({ en: 'Editable summary', hi: 'संपादन योग्य सारांश' })}</h2>
              {draft && <Pencil className="h-4 w-4 text-copper-400" />}
            </div>

            {!draft ? (
              <p className="rounded-2xl border border-dashed border-charcoal-600/70 px-5 py-10 text-center text-sm text-ivory-300/60">
                {t({
                  en: 'Describe the problem on the left — the summary will appear here for you to edit.',
                  hi: 'बाईं ओर समस्या बताएं — सारांश यहाँ आएगा जिसे आप संपादित कर सकते हैं।',
                })}
              </p>
            ) : (
              <div className="space-y-4">
                <div>
                  <label className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.2em] text-copper-400">
                    {t({ en: 'Department', hi: 'विभाग' })}
                  </label>
                  <select
                    className="input-field appearance-none bg-charcoal-900"
                    value={draft.institutionId ?? ''}
                    onChange={(e) => {
                      const selected = getInstitution(e.target.value);
                      updateDraft({ institutionId: selected?.id ?? null, department: selected?.name ?? '' });
                    }}
                  >
                    <option value="">{t({ en: '— select department —', hi: '— विभाग चुनें —' })}</option>
                    {INSTITUTIONS.map((i) => (
                      <option key={i.id} value={i.id}>{i.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.2em] text-copper-400">
                    {FIELD_LABELS.description[lang]}
                  </label>
                  <textarea
                    className="input-field min-h-[96px] resize-y"
                    value={draft.description}
                    onChange={(e) => updateDraft({ description: e.target.value })}
                  />
                </div>

                <button
                  onClick={() => setDetailsOpen((o) => !o)}
                  className="flex w-full items-center justify-between rounded-xl border border-charcoal-600/60 px-4 py-2.5 text-xs text-ivory-300/80 hover:border-copper-600/50"
                >
                  {t({ en: 'Incident details (date, time, place)', hi: 'घटना का विवरण (तारीख, समय, स्थान)' })}
                  <ChevronDown className={`h-4 w-4 transition-transform ${detailsOpen ? 'rotate-180' : ''}`} />
                </button>
                {detailsOpen && (
                  <div className="grid gap-3 rounded-xl border border-charcoal-700/60 bg-charcoal-900/60 p-4 sm:grid-cols-3">
                    <div>
                      <label className="mb-1 block text-[10px] text-ivory-300/60">{FIELD_LABELS.date[lang]}</label>
                      <input type="date" className="input-field !px-3 !py-2 text-xs" value={draft.date} onChange={(e) => updateDraft({ date: e.target.value })} />
                    </div>
                    <div>
                      <label className="mb-1 block text-[10px] text-ivory-300/60">{FIELD_LABELS.time[lang]}</label>
                      <input type="time" className="input-field !px-3 !py-2 text-xs" value={draft.time} onChange={(e) => updateDraft({ time: e.target.value })} />
                    </div>
                    <div>
                      <label className="mb-1 block text-[10px] text-ivory-300/60">{FIELD_LABELS.location[lang]}</label>
                      <input className="input-field !px-3 !py-2 text-xs" placeholder="—" value={draft.location} onChange={(e) => updateDraft({ location: e.target.value })} />
                    </div>
                    <div className="sm:col-span-3">
                      <label className="mb-1 block text-[10px] text-ivory-300/60">{FIELD_LABELS.severity[lang]}</label>
                      <div className="flex gap-2">
                        {(['low', 'medium', 'high'] as const).map((s) => (
                          <button
                            key={s}
                            onClick={() => updateDraft({ severity: s })}
                            className={`rounded-full border px-4 py-1.5 text-xs capitalize transition-colors ${
                              draft.severity === s
                                ? 'border-emerald-500/60 bg-emerald-600/20 text-emerald-300'
                                : 'border-charcoal-600 text-ivory-300/70 hover:border-ivory-400/40'
                            }`}
                          >
                            {s}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {!confirmed ? (
                  <div className="flex flex-wrap gap-3 pt-1">
                    <button onClick={confirmDraft} className="btn-primary flex-1">
                      <CheckCircle2 className="h-4 w-4" /> {t({ en: 'Confirm & see submission guidance', hi: 'पुष्टि करें और मार्गदर्शन देखें' })}
                    </button>
                    <button onClick={reset} className="btn-ghost">{t({ en: 'Discard', hi: 'हटाएं' })}</button>
                  </div>
                ) : (
                  <div className="rounded-2xl border border-emerald-700/40 bg-emerald-900/15 p-5">
                    <p className="flex items-start gap-2.5 text-sm leading-relaxed text-emerald-200">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                      {t({
                        en: 'Summary confirmed and saved to your demo history. This prototype does NOT submit anything to any authority — carry this summary to the office or portal yourself.',
                        hi: 'सारांश पुष्ट और डेमो इतिहास में सहेजा गया। यह प्रोटोटाइप किसी अधिकारी/पोर्टल पर कुछ भी जमा नहीं करता — यह सारांश स्वयं कार्यालय या पोर्टल पर ले जाएं।',
                      })}
                    </p>
                    <button onClick={reset} className="btn-ghost mt-4 !py-2 !text-xs">
                      {t({ en: 'Prepare another complaint', hi: 'नई शिकायत तैयार करें' })}
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Submission guidance */}
          <div className="surface rounded-3xl p-6">
            <h3 className="flex items-center gap-2 font-display text-base text-ivory-100">
              <ExternalLink className="h-4 w-4 text-copper-400" />
              {t({ en: 'Official submission guidance', hi: 'आधिकारिक जमा करने का मार्गदर्शन' })}
            </h3>
            <div className="mt-4 space-y-4">
              {submissionGuidance.map((g) => (
                <div key={g.label}>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-copper-400">{g.label}</p>
                  <p className="mt-1 text-[13px] leading-relaxed text-ivory-200/85">{g.body}</p>
                </div>
              ))}
            </div>
            <p className="mt-5 flex items-start gap-2 border-t border-charcoal-700/50 pt-4 text-[11px] leading-relaxed text-ivory-300/55">
              <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-copper-400" />
              {t({
                en: 'This platform never claims a complaint was officially submitted or tracked. Always obtain an acknowledgement from the office or portal you submit to.',
                hi: 'यह प्लेटफ़ॉर्म कभी दावा नहीं करता कि शिकायत आधिकारिक रूप से जमा या ट्रैक हुई। जमा करने पर हमेशा पावती लें।',
              })}
            </p>
            {inst && (
              <Link to={`/explore/${inst.id}`} className="btn-ghost mt-4 !py-2 !text-xs">
                {t({ en: `Learn about ${inst.shortName}`, hi: `${inst.shortName} के बारे में` })}
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
