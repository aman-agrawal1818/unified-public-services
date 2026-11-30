import { cn } from '@/lib/utils';

/** Animated voice waveform bars. Passes through custom heights. */
export function VoiceWave({
  active,
  className,
  barClass,
}: {
  active: boolean;
  className?: string;
  barClass?: string;
}) {
  const bars = [
    { anim: 'animate-wave-1', h: 'h-3' },
    { anim: 'animate-wave-2', h: 'h-5' },
    { anim: 'animate-wave-3', h: 'h-7' },
    { anim: 'animate-wave-2', h: 'h-5' },
    { anim: 'animate-wave-1', h: 'h-3' },
  ];
  return (
    <div className={cn('flex items-center gap-[3px]', className)} aria-hidden>
      {bars.map((b, i) => (
        <span
          key={i}
          className={cn(
            'w-[3px] rounded-full origin-center transition-all duration-300',
            b.h,
            active ? `${b.anim} bg-emerald-400` : 'bg-charcoal-500 scale-y-[0.4]',
            barClass,
          )}
        />
      ))}
    </div>
  );
}
