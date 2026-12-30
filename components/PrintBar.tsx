'use client';

import { LangToggle } from './Bits';
import T from './T';

/** Files made by scripts/generate-menu-pdf.mjs, [me, en]. The theme switch is a plain checkbox read by print.css. */
const PDF = {
  dark: ['/atrium-meni.pdf', '/atrium-menu-en.pdf'],
  light: ['/atrium-meni-svijetla.pdf', '/atrium-menu-en-light.pdf'],
  press: ['/atrium-meni-stamparija.pdf', '/atrium-menu-en-press.pdf'],
} as const;

function Pdf({ kind, me, en, className }: { kind: keyof typeof PDF; me: string; en: string; className: string }) {
  return (
    <>
      <a data-l="me" href={PDF[kind][0]} download className={className}>{me}</a>
      <a data-l="en" lang="en" href={PDF[kind][1]} download className={className}>{en}</a>
    </>
  );
}

export default function PrintBar() {
  return (
    <div className="pm-bar">
      <a href="/meni" className="pm-return"><T me="← Nazad na sajt" en="← Back to the site" /></a>
      <span data-live><LangToggle /></span>
      <label className="pm-switch"><input type="checkbox" id="pm-light" /><span><T me="Svijetla verzija" en="Light version" /></span></label>
      <button type="button" data-print onClick={() => window.print()}><T me="Printuj meni" en="Print the menu" /></button>
      <Pdf kind="press" me="PDF za štampariju" en="PDF for a print shop" className="pm-press" />
      <Pdf kind="dark" me="Preuzmi PDF" en="Download PDF" className="pm-get pm-if-dark" />
      <Pdf kind="light" me="Preuzmi PDF" en="Download PDF" className="pm-get pm-if-light" />
    </div>
  );
}
