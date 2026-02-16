'use client'; // Error components harus Client Component

import { useEffect } from 'react';

export default function Error({ error, reset }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-red-50 p-4 text-center">
      <h2 className="text-2xl font-bold text-red-600 mb-2">Terjadi Kesalahan!</h2>
      <p className="text-gray-600 mb-6 max-w-md">
        Gagal mengambil data produk. Pastikan koneksi internet lancar atau coba lagi nanti.
      </p>
      <button
        onClick={() => reset()} // Coba render ulang segmen
        className="bg-red-600 text-white px-6 py-2 rounded hover:bg-red-700 transition"
      >
        Coba Lagi
      </button>
    </div>
  );
}