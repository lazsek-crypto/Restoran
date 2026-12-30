# Atrium Gastro Bar

Next.js sajt restorana: početna `/`, digitalni meni i naručivanje `/meni`, panel `/admin`, ekran vozača `/vozac`, praćenje narudžbe `/pracenje/[code]` i prodajna ponuda `/ponuda`.

```
npm install
npm run dev
```

Prije commita: `npm run lint`, `npx tsc --noEmit`, `npm run build`.

- **Podaci restorana** su u `lib/config.ts`, a meni i cijene u `lib/menu.ts`.
- **Domen** se nigdje ne upisuje. Uzima se glavni domen Vercel projekta, pa poslije dodavanja domena treba jedan Redeploy.
- **Demo i prave narudžbe:** bez podešenih promjenljivih iz `.env.example` sajt je demo i ima `noindex`. Kad se podese, narudžbe su prave i sajt se otvara Google-u. `/ponuda`, `/admin`, `/vozac` i `/pracenje` su uvijek `noindex`.
- `public/atrium-ponuda.pdf` je odštampana stranica `/ponuda`. Poslije izmjene ponude treba je ponovo odštampati.
