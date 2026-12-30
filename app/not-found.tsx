import { Header } from '@/components/Shell';
import T from '@/components/T';

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="shell grid min-h-[60dvh] content-center justify-items-start gap-6 py-20">
        <h1 className="font-display text-5xl"><T me="Ova stranica ne postoji" en="This page does not exist" /></h1>
        <div className="flex flex-wrap gap-3">
          <a href="/meni" className="btn btn-brass"><T me="Otvori meni" en="Open the menu" /></a>
          <a href="/" className="btn btn-line"><T me="Početna" en="Home" /></a>
        </div>
      </main>
    </>
  );
}
