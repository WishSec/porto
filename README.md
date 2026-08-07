# Kelvin — Portfolio

Portfolio pribadi dibangun dengan **Next.js 14 (App Router)** + **TypeScript** + **Tailwind CSS**.

Konsep desain: campuran poster/tin-sign vintage (terinspirasi rak koleksi di foto profil) dengan
sentuhan terminal/CTF untuk mencerminkan minat cyber security — palet krem-mustard-rust, tipografi
poster tebal, dan kartu bergaya sticker dengan bayangan hard-shadow.

## Menjalankan secara lokal

```bash
npm install
npm run dev
```

Buka http://localhost:3000

## Build production

```bash
npm run build
npm run start
```

## Struktur

```
app/
  layout.tsx      -> font + metadata
  page.tsx         -> menyusun semua section
  globals.css      -> token warna, tekstur kertas, style sticker/terminal
components/
  Nav.tsx
  Hero.tsx
  TerminalBoot.tsx -> animasi terminal mengetik di hero
  About.tsx
  Skills.tsx
  Projects.tsx
  Achievements.tsx
  Contact.tsx
lib/
  data.ts          -> semua konten (ganti teks di sini)
public/
  profile.jpg      -> foto profil yang dipakai di hero
```

## Mengubah konten

Semua teks (proyek, skill, pencapaian, kontak) ada di satu file: `lib/data.ts`.
Cukup edit array di sana, tampilan menyesuaikan otomatis.

## Deploy

Paling gampang lewat [Vercel](https://vercel.com):
1. Push folder ini ke GitHub.
2. Import repo di Vercel, framework otomatis terdeteksi Next.js.
3. Deploy — selesai.
