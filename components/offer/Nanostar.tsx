/** The studio's mark and name. */
export default function Nanostar({ className, accent }: { className: string; accent: string }) {
  return (
    <span className={className}>
      <svg viewBox="70 70 400 400" aria-hidden="true" width={24} height={24}><path fill="currentColor" d="m255 70 35 153 151 33-151 33-34 152-34-152-152-33 152-33z" /><path fill={accent} d="m389 312 15 64 62 13-62 14-15 63-14-63-63-14 63-13z" /></svg>
      Nanostar.me
    </span>
  );
}
