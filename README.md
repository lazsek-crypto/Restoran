# Atrium Gastro Bar

Next.js sajt restorana: početna `/`, digitalni meni i naručivanje `/meni`, panel `/admin`, ekran vozača `/vozac`, praćenje narudžbe `/pracenje/[code]` i prodajna ponuda `/ponuda`.

```
npm install
npm run dev
```

Prije commita: `npm run lint`, `npx tsc --noEmit`, `npm run build`.

- **Podaci restorana** su u `lib/config.ts`, a meni i cijene u `lib/menu.ts`.
- **Kontakt podaci su namjerno izmišljeni** jer restoran nije naručio sajt. Ne upisuj prave dok restoran ne pristane.
- **Domen** se nigdje ne upisuje. Uzima se glavni domen Vercel projekta, pa poslije dodavanja domena treba jedan Redeploy.
- **Demo i prave narudžbe:** bez podešenih promjenljivih iz `.env.example` sajt je demo i ima `noindex`. Kad se podese, narudžbe su prave i sajt se otvara Google-u. `/ponuda`, `/admin`, `/vozac` i `/pracenje` su uvijek `noindex`.
- **Lozinka za sajt:** dok je `SITE_PASSWORD` podešen na Vercelu, bez nje se ne otvara nijedna stranica, PDF ni API (`middleware.ts`, `lib/gate.ts`). Bez te promjenljive sajt je zaključan za sve, a vrijednost `off` ga otvara svima. Repozitorijum je javan, zato lozinku ne upisuj u kod. Zaključan sajt Google ne može da prikaže. Poslije izmjene treba Redeploy.
- **Meni za štampu** je na `/meni-pdf` i čita iste podatke iz `lib/menu.ts`; raspored strana je u `lib/print-menu.ts`. Poslije svake izmjene jela ili cijena pokreni `npm run pdf:meni` i commituj nove fajlove `public/atrium-men*`, jer Vercel ne pravi PDF. Za štampariju su `atrium-meni-stamparija.pdf` i `atrium-menu-en-press.pdf`, sa 3 mm ispusta.
- `public/atrium-ponuda.pdf` je odštampana stranica `/ponuda`. Poslije izmjene ponude treba je ponovo odštampati.
- **Fotografije** obrađuje `node scripts/enhance-atrium-photos.mjs` (boja, oštrina, WebP) iz originala u `_backup_atrium_originals/`, koji nije u repou. Kadar po jelu je `FOCUS` u `components/Photo.tsx`. `public/og.jpg` je snimak početne i mijenja se ručno.
