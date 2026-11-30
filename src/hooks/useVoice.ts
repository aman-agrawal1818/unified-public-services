import { useCallback, useEffect, useRef, useState } from 'react';

/* Minimal typings for the Web Speech API (not in default TS lib for all targets) */
interface SpeechRecognitionAlternativeLike {
  transcript: string;
}
interface SpeechRecognitionResultLike {
  isFinal: boolean;
  0: SpeechRecognitionAlternativeLike;
}
interface SpeechRecognitionEventLike {
  resultIndex: number;
  results: { length: number } & Record<number, SpeechRecognitionResultLike>;
}
interface SpeechRecognitionLike {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  start(): void;
  stop(): void;
  abort(): void;
  onresult: ((e: SpeechRecognitionEventLike) => void) | null;
  onerror: ((e: { error: string }) => void) | null;
  onend: (() => void) | null;
  onstart: (() => void) | null;
}
type SpeechRecognitionCtor = new () => SpeechRecognitionLike;

function getRecognitionCtor(): SpeechRecognitionCtor | null {
  if (typeof window === 'undefined') return null;
  const w = window as unknown as Record<string, unknown>;
  return (w['SpeechRecognition'] ?? w['webkitSpeechRecognition']) as SpeechRecognitionCtor | null;
}

export function isSpeechRecognitionSupported(): boolean {
  return getRecognitionCtor() !== null;
}

export function isSpeechSynthesisSupported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window;
}

export type VoiceState = 'idle' | 'listening' | 'processing' | 'speaking';

export function useVoiceInput(lang: string) {
  const [state, setState] = useState<VoiceState>('idle');
  const [interim, setInterim] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [supported, setSupported] = useState(true);
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const finalRef = useRef('');
  const onFinalRef = useRef<((text: string) => void) | null>(null);

  useEffect(() => {
    setSupported(isSpeechRecognitionSupported());
    return () => recognitionRef.current?.abort();
  }, []);

  const start = useCallback(
    (onFinal: (text: string) => void) => {
      const Ctor = getRecognitionCtor();
      if (!Ctor) {
        setSupported(false);
        setError('Voice input is not supported in this browser. Please use the text box instead.');
        return;
      }
      recognitionRef.current?.abort();
      setError(null);
      setInterim('');
      finalRef.current = '';
      onFinalRef.current = onFinal;

      const rec = new Ctor();
      rec.lang = lang;
      rec.continuous = false;
      rec.interimResults = true;
      recognitionRef.current = rec;

      rec.onstart = () => setState('listening');
      rec.onresult = (e) => {
        let interimText = '';
        for (let i = e.resultIndex; i < e.results.length; i++) {
          const r = e.results[i];
          if (r.isFinal) finalRef.current += r[0].transcript;
          else interimText += r[0].transcript;
        }
        setInterim(interimText);
      };
      rec.onerror = (e) => {
        if (e.error === 'not-allowed' || e.error === 'service-not-allowed') {
          setError('Microphone permission was denied. Allow mic access in your browser settings, or type below.');
        } else if (e.error === 'no-speech') {
          setError('No speech detected. Try again a little closer to the microphone.');
        } else if (e.error !== 'aborted') {
          setError('Voice input failed. Please try again or use the text box.');
        }
        setState('idle');
      };
      rec.onend = () => {
        setState((s) => (s === 'listening' ? 'idle' : s));
        setInterim('');
        const finalText = finalRef.current.trim();
        if (finalText && onFinalRef.current) {
          const cb = onFinalRef.current;
          onFinalRef.current = null;
          cb(finalText);
        }
      };
      try {
        rec.start();
      } catch {
        setError('Could not start the microphone. Please try again.');
        setState('idle');
      }
    },
    [lang],
  );

  const stop = useCallback(() => {
    recognitionRef.current?.stop();
  }, []);

  return { start, stop, state, interim, error, setError, supported };
}

export function useSpeechOutput(lang: string) {
  const [speaking, setSpeaking] = useState(false);

  const speak = useCallback(
    (text: string) => {
      if (!isSpeechSynthesisSupported() || !text) return;
      window.speechSynthesis.cancel();
      const plain = text.replace(/\*\*/g, '');
      const utter = new SpeechSynthesisUtterance(plain);
      utter.lang = lang === 'hi' ? 'hi-IN' : 'en-IN';
      utter.rate = 0.98;
      utter.onend = () => setSpeaking(false);
      utter.onerror = () => setSpeaking(false);
      setSpeaking(true);
      window.speechSynthesis.speak(utter);
    },
    [lang],
  );

  const stopSpeaking = useCallback(() => {
    if (isSpeechSynthesisSupported()) window.speechSynthesis.cancel();
    setSpeaking(false);
  }, []);

  return { speak, stopSpeaking, speaking };
}
