# Atrium Gastro Bar

Next.js sajt restorana: početna `/`, digitalni meni i naručivanje `/meni`, panel `/admin`, ekran vozača `/vozac`, praćenje narudžbe `/pracenje/[code]` i prodajna ponuda `/ponuda`.

```
npm install
npm run dev
```

Prije commita: `npm run lint`, `npx tsc --noEmit`, `npm run build`.

- **Podaci restorana** su u `lib/config.ts`, a meni i cijene u `lib/menu.ts`.
- **Domen** se nigdje ne upisuje. Uzima se glavni domen Vercel projekta, pa poslije dodavanja domena treba jedan Redeploy.
- **Demo i prave narudžbe:** bez podešenih promjenljivih iz `.env.example` sajt je demo. Kad se podese, narudžbe su prave.
- **Google:** početna i `/meni` su otvorene za pretragu, i dok je sajt demo. `/ponuda`, `/admin`, `/vozac` i `/pracenje` su uvijek `noindex`.
- **Meni za štampu** je na `/meni-pdf` i čita iste podatke iz `lib/menu.ts`; raspored strana je u `lib/print-menu.ts`. Poslije svake izmjene jela ili cijena pokreni `npm run pdf:meni` i commituj nove fajlove `public/atrium-men*`, jer Vercel ne pravi PDF. Za štampariju su `atrium-meni-stamparija.pdf` i `atrium-menu-en-press.pdf`, sa 3 mm ispusta.
- `public/atrium-ponuda.pdf` je odštampana stranica `/ponuda`. Poslije izmjene ponude treba je ponovo odštampati.
