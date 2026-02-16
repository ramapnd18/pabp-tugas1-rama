// src/app/products/page.js
import Link from "next/link";
import SearchBar from "@/components/SearchBar"; // <--- 1. Import ini

async function getSSRProducts() {
  const res = await fetch('https://dummyjson.com/products?limit=30', { 
    cache: 'no-store' 
  });
  
  if (!res.ok) throw new Error('Gagal fetch data produk');
  return res.json();
}

export default async function ProductsPage() {
  const data = await getSSRProducts();

  return (
    <div className="min-h-screen bg-gray-50 p-8 font-sans">
      <div className="max-w-6xl mx-auto">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-6">
          <div>
            <h1 className="text-3xl font-bold text-blue-900">Katalog Lengkap (SSR)</h1>
            <p className="text-sm text-gray-500 mt-1">
              Data halaman ini diambil dari Server. Search Bar di bawah adalah Client (CSR).
            </p>
          </div>
          <Link href="/" className="text-blue-600 hover:text-blue-800 font-medium">
            ← Home
          </Link>
        </div>

        {/* 2. Pasang Component CSR Disini */}
        <SearchBar />

        {/* Grid Produk (SSR) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {data.products.map((product) => (
            <div key={product.id} className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-xl transition duration-300">
              <div className="h-48 bg-gray-100 relative">
                <img 
                  src={product.thumbnail} 
                  alt={product.title}
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-2 right-2 bg-black/70 text-white text-xs px-2 py-1 rounded">
                  {product.category}
                </span>
              </div>
              <div className="p-4">
                <h2 className="font-bold text-gray-800 truncate mb-1">{product.title}</h2>
                <div className="flex justify-between items-end mt-4">
                  <span className="text-lg font-bold text-green-600">${product.price}</span>
                  <span className="text-sm font-semibold text-yellow-600">★ {product.rating}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}