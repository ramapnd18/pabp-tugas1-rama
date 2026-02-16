// src/app/products/loading.js
export default function Loading() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
      {/* Animasi Spinner Sederhana dengan Tailwind */}
      <div className="w-16 h-16 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin mb-4"></div>
      <h2 className="text-xl font-semibold text-gray-700">Memuat Data Terbaru...</h2>
      <p className="text-gray-500 text-sm">Sedang mengambil data dari server (SSR)</p>
    </div>
  );
}