'use client';

import { ArrowLeft, Download, Printer } from 'lucide-react';

type Props = { back: string; pdf: string; labels: { back: string; print: string; pdf: string } };

/** The finished PDF is a file because phones and tablets print pages with their own margins. */
export default function OfferBar({ back, pdf, labels }: Props) {
  return (
    <div className="offer-bar">
      <div>
        <a href={back}><ArrowLeft aria-hidden="true" />{labels.back}</a>
        <button type="button" onClick={() => window.print()} aria-label={labels.print}><Printer aria-hidden="true" /><span>{labels.print}</span></button>
        <a href={pdf} download className="offer-pdf"><Download aria-hidden="true" />{labels.pdf}</a>
      </div>
    </div>
  );
}
