/** ATRIUM drawn as plain strokes. The A has no crossbar: it is the arch of the name. */
export default function Wordmark({ className = '', sub = true }: { className?: string; sub?: boolean }) {
  return (
    <span className={`inline-flex flex-col ${className}`}>
      <svg viewBox="0 0 174 30" role="img" aria-label="Atrium" className="block h-auto w-full" fill="none" stroke="currentColor" strokeWidth="2.6">
        <path d="M2 29 14 2.500 26 29M32 3h23M43.500 3v26M65 29V3h9.500a7 7 0 0 1 0 14H65m10 0 9 12M97 3v26M110 3v15.500a9.250 9.250 0 0 0 18.500 0V3M142 29V4l14.500 18L171 4v25" strokeLinejoin="bevel" />
      </svg>
      {sub && <span className="mt-1.5 font-mono text-[9px] leading-none tracking-[0.42em] text-brass">GASTRO BAR</span>}
    </span>
  );
}
