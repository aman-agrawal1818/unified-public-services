import { INSTITUTIONS } from '@/data/institutions';
import type { IntentResult, Language, Service, ServiceDoc } from '@/data/types';

/**
 * Local rule-based demonstration engine.
 * Matches citizen input against institution/service/doc keywords.
 * Not a live AI model — intentionally transparent and offline.
 */

const STOP_WORDS = new Set([
  'i', 'me', 'my', 'we', 'you', 'the', 'a', 'an', 'is', 'are', 'was', 'how',
  'do', 'does', 'what', 'which', 'where', 'when', 'to', 'for', 'of', 'in',
  'on', 'at', 'and', 'or', 'can', 'please', 'help', 'want', 'need', 'have',
  'hai', 'kya', 'kaise', 'kaisay', 'mujhe', 'mera', 'meri', 'karna', 'kar',
  'ka', 'ki', 'ke', 'se', 'par', 'mein', 'ye', 'yeh', 'ek',
]);

function normalize(text: string): string {
  return text.toLowerCase().replace(/[^\w\s]/g, ' ').replace(/\s+/g, ' ').trim();
}

function tokens(text: string): string[] {
  return normalize(text)
    .split(' ')
    .filter((t) => t.length > 1 && !STOP_WORDS.has(t));
}

/** Strip Hindi Devanagari to rough romanisation via simple mapping for match keys. */
function romanize(text: string): string {
  const map: Record<string, string> = {
    'कैसे': 'kaise', 'करें': 'karen', 'करूं': 'karu', 'क्या': 'kya',
    'मुझे': 'mujhe', 'बताइए': 'bataiye', 'बताओ': 'batao', 'चाहिए': 'chahiye',
    'फॉर्म': 'form', 'भरना': 'bharna', 'बिजली': 'bijli', 'बैंक': 'bank',
    'पोस्ट': 'post', 'ऑफिस': 'office', 'पानी': 'pani', 'गैस': 'gas',
    'सिलेंडर': 'cylinder', 'शिकायत': 'shikayat', 'लाइसेंस': 'licence',
    'प्रमाण': 'praman', 'पत्र': 'patra', 'स्कूल': 'school', 'अस्पताल': 'hospital',
  };
  let out = text;
  for (const [dev, rom] of Object.entries(map)) out = out.split(dev).join(` ${rom} `);
  return out;
}

function scoreKeywords(text: string, keywords: string[]): number {
  const hay = normalize(romanize(text));
  let score = 0;
  for (const kw of keywords) {
    if (hay.includes(kw)) score += kw.includes(' ') ? 3 : 2;
  }
  return score;
}

export function identifyIntent(input: string): IntentResult {
  let best: IntentResult = { institutionId: null, service: null, confidence: 0 };

  for (const inst of INSTITUTIONS) {
    const instScore = scoreKeywords(input, inst.keywords);
    let serviceBest: Service | null = null;
    let serviceScore = 0;
    for (const svc of inst.services) {
      const s = scoreKeywords(input, svc.keywords);
      if (s > serviceScore) {
        serviceScore = s;
        serviceBest = svc;
      }
    }
    // Doc-level match outranks generic service match
    let docBest: ServiceDoc | null = null;
    let docScore = 0;
    for (const svc of inst.services) {
      if (!svc.doc) continue;
      const d = scoreKeywords(input, svc.doc.keywords);
      if (d > docScore) {
        docScore = d;
        docBest = svc.doc;
      }
      if (scoreKeywords(input, svc.doc.keywords) > 0 && serviceBest === null) serviceBest = svc;
    }
    const total = instScore + serviceScore + docScore * 2;
    if (total > best.confidence) {
      best = {
        institutionId: inst.id,
        service: docBest && serviceBest && serviceBest.doc === docBest ? serviceBest : (serviceBest ?? null),
        confidence: total,
      };
    }
  }

  if (best.confidence < 2) return { institutionId: null, service: null, confidence: best.confidence };
  return best;
}

const COMPLAINT_SIGNALS = [
  'complaint', 'problem', 'issue', 'broken', 'not working', 'no response',
  'delay', 'denied', 'wrong', 'overcharge', 'cheat', 'dirty', 'contaminated',
  'stuck', 'pending', 'not received', 'not delivered', 'harass', 'fraud',
  'shikayat', 'shikayat hai', 'problem hai', 'nahi', 'nahin', 'galat',
  'der', 'paise', 'lat', 'rok',
];

export function isComplaintFlavored(input: string): boolean {
  const hay = normalize(romanize(input));
  return COMPLAINT_SIGNALS.some((s) => hay.includes(s));
}

// ---------------------------------------------------------------------------
// Response text generation (bilingual)
// ---------------------------------------------------------------------------

function instName(id: string, lang: Language): string {
  const inst = INSTITUTIONS.find((i) => i.id === id);
  if (!inst) return '';
  return lang === 'hi' && inst.id === 'post-office' ? 'डाकघर' : inst.name;
}

export function helpResponse(input: string, lang: Language) {
  const intent = identifyIntent(input);
  const inst = INSTITUTIONS.find((i) => i.id === intent.institutionId);
  const service = intent.service;

  if (!inst || !service) {
    return lang === 'hi'
      ? {
          text: 'मैं विषय पहचान नहीं पाया। कृपया थोड़ा विस्तार से बताएं — जैसे "बैंक खाता खोलना है", "बिजली बिल में गड़बड़ है", या "सुकन्या फॉर्म भरना है"।',
          meta: undefined,
        }
      : {
          text: 'I could not identify the topic yet. Please describe it a bit more — for example "I want to open a bank account", "my electricity bill is wrong", or "how do I fill the Sukanya form".',
          meta: undefined,
        };
  }

  const doc = service.doc;
  const steps = doc?.steps;
  const documents = doc?.documents;
  const eligibility = doc?.eligibility;

  const base = lang === 'hi'
    ? `यह **${instName(inst.id, 'hi')}** की सेवा **“${service.name}”** से जुड़ी है। ${service.summary}`
    : `This comes under the **${inst.name}** service **“${service.name}”**. ${service.summary}`;

  const tail = lang === 'hi'
    ? ' और अगले कदम समझना चाहते हैं तो पूछिए — जैसे "कौन से दस्तावेज़ चाहिए?" या "पात्रता क्या है?"'
    : ' Ask follow-ups like "what documents do I need?" or "what is the eligibility?" to go deeper.';

  return {
    text: base + tail,
    meta: {
      institutionId: inst.id,
      steps,
      documents,
      eligibility,
      quickReplies: lang === 'hi'
        ? ['कौन से दस्तावेज़ चाहिए?', 'पात्रता क्या है?', 'आगे क्या करें?', 'शिकायत दर्ज करनी है']
        : ['What documents are needed?', 'What is the eligibility?', 'What are the next steps?', 'Raise a complaint'],
    },
  };
}

export function followUpResponse(
  question: string,
  ctx: { institutionId: string | null; service: Service | null },
  lang: Language,
) {
  const inst = INSTITUTIONS.find((i) => i.id === ctx.institutionId);
  const service = ctx.service;
  const q = normalize(romanize(question));

  if (!inst || !service) return helpResponse(question, lang);

  if (/document|kagaz|dastavez|documents|paper/.test(q)) {
    const docs = service.doc?.documents;
    if (docs) {
      return {
        text: lang === 'hi'
          ? `“${service.name}” के लिए ये दस्तावेज़ लगेंगे:`
          : `For “${service.name}” you will need these documents:`,
        meta: { institutionId: inst.id, documents: docs, quickReplies: lang === 'hi' ? ['पात्रता?', 'कदम?'] : ['Eligibility?', 'Steps?'] },
      };
    }
    return {
      text: lang === 'hi'
        ? 'इस सेवा के लिए आमतौर पर आधार, पते का प्रमाण और संबंधित फॉर्म की एक छायाप्रति काफी रहती है। सटीक सूची के लिए कार्यालय में पुष्टि कर लें।'
        : 'For this service, Aadhaar, address proof and a copy of the relevant form are usually sufficient. Confirm the exact list at the office counter.',
      meta: { institutionId: inst.id },
    };
  }

  if (/eligib|patri|who can|kaun/.test(q)) {
    const elig = service.doc?.eligibility;
    return {
      text: elig ?? (lang === 'hi'
        ? 'सामान्य पात्रता: भारतीय नागरिक, संबंधित क्षेत्र का निवासी, और सेवा-विशेष शर्तें। विवरण के लिए कार्यालय/पोर्टल देखें।'
        : 'General eligibility: Indian citizen, resident of the relevant area, and service-specific conditions. Check the office or portal for details.'),
      meta: { institutionId: inst.id },
    };
  }

  if (/step|kaise|how|process|procedure|tarika|next/.test(q)) {
    const steps = service.doc?.steps;
    if (steps) {
      return {
        text: lang === 'hi' ? `“${service.name}” के कदम:` : `Steps for “${service.name}”:`,
        meta: { institutionId: inst.id, steps },
      };
    }
    return {
      text: lang === 'hi'
        ? `${service.summary} आगे बढ़ने के लिए नज़दीकी कार्यालय या ऑनलाइन पोर्टल का उपयोग करें।`
        : `${service.summary} To proceed, visit the nearest office or the official online portal.`,
      meta: { institutionId: inst.id },
    };
  }

  if (/complain|shikayat|problem/.test(q)) {
    return {
      text: lang === 'hi'
        ? 'ठीक है — मैं आपको शिकायत दर्ज करने वाले पेज पर ले चलता हूँ, जहाँ आप विवरण भरकर सारांश तैयार कर सकते हैं।'
        : 'Sure — I will take you to the complaint page where you can describe the issue and prepare a summary.',
      meta: { institutionId: inst.id, quickReplies: lang === 'hi' ? ['शिकायत पेज खोलें'] : ['Open complaint page'] },
    };
  }

  // Generic follow-up: restate the service summary and invite specifics
  return {
    text: lang === 'hi'
      ? `${inst.name} — “${service.name}”: ${service.summary} कोई और सवाल हो तो पूछिए।`
      : `${inst.name} — “${service.name}”: ${service.summary} Ask me anything more about this.`,
    meta: { institutionId: inst.id },
  };
}
