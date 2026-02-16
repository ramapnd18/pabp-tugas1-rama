import { getProducts } from "@/lib/api";
import Link from "next/link";

export default async function Home() {
  // 1. Ambil data saat build time (SSG)
  const data = await getProducts();

  return (
    <div className="min-h-screen bg-gray-100 p-8 font-sans">
      {/* Header */}
      <header className="max-w-4xl mx-auto text-center mb-10">
        <h1 className="text-4xl font-bold text-blue-900 mb-4">
          Toko Rama (SSG Demo)
        </h1>
        <p className="text-gray-600 mb-6">
          Halaman ini bersifat <span className="font-bold text-red-500">Statis</span>. 
          Data diambil sekali saat build, loadingnya super cepat!
        </p>
        <Link 
          href="/products" 
          className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition"
        >
          Lihat Semua Produk (SSR Mode) →
        </Link>
      </header>

      {/* Grid Produk */}
      <main className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
        {data.products.map((product) => (
          <div key={product.id} className="bg-white p-4 rounded-xl shadow hover:shadow-lg transition">
            <div className="h-40 bg-gray-200 rounded-lg mb-4 overflow-hidden relative">
               <img 
                src={product.thumbnail} 
                alt={product.title}
                className="object-cover w-full h-full"
               />
            </div>
            <h2 className="font-bold text-lg mb-1 truncate">{product.title}</h2>
            <p className="text-gray-500 text-sm mb-3 capitalize">{product.category}</p>
            <div className="flex justify-between items-center">
              <span className="text-green-600 font-bold text-xl">${product.price}</span>
              <span className="text-yellow-500 text-sm flex items-center">
                ★ {product.rating}
              </span>
            </div>
          </div>
        ))}
      </main>
    </div>
  );
}