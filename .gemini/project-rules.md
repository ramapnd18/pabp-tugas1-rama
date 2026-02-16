# GEMINI PROJECT CONTEXT - TUGAS WEB PLATFORM

## 1. Identitas Proyek
- **Nama:** Tugas 1 Pengembangan Aplikasi Berbasis Platform
- [cite_start]**Deadline:** 21 Februari 2026 [cite: 5]
- **Tujuan:** Membuat aplikasi Next.js dengan implementasi SSG, SSR, dan CSR.
- **Tech Stack:** Next.js 15 (App Router), Tailwind CSS, JavaScript.
- [cite_start]**Data Source:** https://dummyjson.com [cite: 27]

## 2. Aturan Implementasi (Wajib)
1.  **SSG (Static Site Generation):** Halaman Home (`/`) harus fetch data saat build time (default fetch).
2.  [cite_start]**SSR (Server-Side Rendering):** Halaman List Produk (`/products`) harus fetch data setiap request (`cache: 'no-store'`)[cite: 23].
3.  [cite_start]**CSR (Client-Side Rendering):** Komponen interaktif (Search/Filter) harus menggunakan `'use client'`, `useState`, dan `useEffect`[cite: 24, 29].
4.  **Styling:** Gunakan Tailwind CSS. Hindari CSS module jika memungkinkan.

## 3. Struktur Folder
- `src/app/` -> Pages & Layouts
- `src/components/` -> Reusable components (Navbar, SearchBar, Card)
- `src/lib/` -> Helper functions (API calls)

## 4. Instruksi Coding
- Jika memberikan kode, berikan FULL CODE untuk file tersebut, jangan potongan.
- Selalu handle error pada fetch API (try-catch).
- Pastikan import path benar (`@/components/...`).