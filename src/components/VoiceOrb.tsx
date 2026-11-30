import type { ReactNode } from 'react';
import { Mic, Square, Volume2, VolumeX } from 'lucide-react';
import { cn } from '@/lib/utils';
import { VoiceWave } from './VoiceWave';

export type OrbState = 'idle' | 'listening' | 'processing' | 'speaking';

interface Props {
  state: OrbState;
  onStart: () => void;
  onStop: () => void;
  disabled?: boolean;
  label?: string;
}

/** Central pulsing voice orb — the primary interaction affordance. */
export function VoiceOrb({ state, onStart, onStop, disabled, label }: Props) {
  const listening = state === 'listening';

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="relative flex items-center justify-center">
        {listening && (
          <>
            <span className="absolute h-24 w-24 rounded-full border border-emerald-400/60 animate-pulse-ring" />
            <span className="absolute h-24 w-24 rounded-full border border-emerald-400/40 animate-pulse-ring [animation-delay:0.6s]" />
          </>
        )}
        <button
          onClick={listening ? onStop : onStart}
          disabled={disabled}
          aria-label={listening ? 'Stop listening' : 'Start voice input'}
          className={cn(
            'relative flex h-20 w-20 items-center justify-center rounded-full transition-all duration-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 disabled:opacity-40',
            listening
              ? 'bg-emerald-600 shadow-[0_0_60px_-8px_rgba(75,188,143,0.8)] scale-105'
              : 'bg-charcoal-800 border border-charcoal-600 hover:border-emerald-500/60 hover:shadow-[0_0_40px_-10px_rgba(75,188,143,0.5)]',
            state === 'processing' && 'animate-pulse',
          )}
        >
          {listening ? (
            <Square className="h-6 w-6 text-ivory-50" fill="currentColor" />
          ) : (
            <Mic className={cn('h-7 w-7 transition-colors', listening || state === 'speaking' ? 'text-emerald-300' : 'text-ivory-200')} strokeWidth={1.75} />
          )}
        </button>
      </div>
      <div className="flex h-8 flex-col items-center gap-1">
        {label ? (
          <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-ivory-300/80">{label}</span>
        ) : null}
        <VoiceWave active={listening} className="h-4" />
      </div>
    </div>
  );
}

export function SpeakToggleButton({
  speaking,
  onToggle,
  autoSpeak,
  onAutoSpeakChange,
}: {
  speaking: boolean;
  onToggle: () => void;
  autoSpeak: boolean;
  onAutoSpeakChange: (v: boolean) => void;
}) {
  return (
    <div className="flex items-center gap-3">
      <button
        onClick={onToggle}
        className={cn(
          'inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs transition-colors',
          speaking
            ? 'border-emerald-500/60 bg-emerald-600/20 text-emerald-300'
            : 'border-charcoal-600 text-ivory-300 hover:border-ivory-400/50',
        )}
      >
        {speaking ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
        {speaking ? 'Speaking… tap to stop' : 'Speak last reply'}
      </button>
      <label className="flex cursor-pointer items-center gap-2 text-xs text-ivory-300/70 select-none">
        <input
          type="checkbox"
          checked={autoSpeak}
          onChange={(e) => onAutoSpeakChange(e.target.checked)}
          className="h-3.5 w-3.5 accent-emerald-500"
        />
        Auto-play replies
      </label>
    </div>
  );
}

export function StatusPill({ state }: { state: OrbState }) {
  const map: Record<OrbState, { label: string; cls: string }> = {
    idle: { label: 'Ready', cls: 'bg-charcoal-700 text-ivory-300' },
    listening: { label: 'Listening', cls: 'bg-emerald-600/25 text-emerald-300 border border-emerald-500/50' },
    processing: { label: 'Processing', cls: 'bg-copper-600/25 text-copper-300 border border-copper-500/50' },
    speaking: { label: 'Responding', cls: 'bg-charcoal-700 text-ivory-200' },
  };
  return (
    <span className={cn('inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-medium font-mono uppercase tracking-widest', map[state].cls)}>
      <span className={cn('h-1.5 w-1.5 rounded-full bg-current', state !== 'idle' && 'animate-pulse')} />
      {map[state].label}
    </span>
  );
}

export function EmptyState({ icon, title, children }: { icon: ReactNode; title: string; children: ReactNode }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 rounded-3xl border border-dashed border-charcoal-600/70 px-8 py-14 text-center">
      <div className="text-copper-400">{icon}</div>
      <h3 className="font-display text-lg text-ivory-100">{title}</h3>
      <p className="max-w-sm text-sm text-ivory-300/70 leading-relaxed">{children}</p>
    </div>
  );
}
