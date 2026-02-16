'use client'; // <--- INI SYARAT WAJIB CSR

import { useState, useEffect } from 'react';

export default function SearchBar() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  // useEffect akan berjalan setiap kali user mengetik (perubahan variable 'query')
  useEffect(() => {
    // Jangan search kalau kosong atau kurang dari 3 huruf
    if (query.length < 3) {
      setResults([]);
      return;
    }

    // Debounce manual sederhana (tunggu user berhenti ngetik sebentar)
    const timeoutId = setTimeout(async () => {
      setLoading(true);
      try {
        const res = await fetch(`https://dummyjson.com/products/search?q=${query}`);
        const data = await res.json();
        setResults(data.products);
      } catch (err) {
        console.error("Gagal mencari:", err);
      } finally {
        setLoading(false);
      }
    }, 500); // Delay 500ms

    // Cleanup function
    return () => clearTimeout(timeoutId);
  }, [query]);

  return (
    <div className="w-full max-w-md mx-auto mb-8 relative">
      <input
        type="text"
        placeholder="Cari produk (Ketik min. 3 huruf)..."
        className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      
      {/* Loading Indicator (CSR UX) */}
      {loading && (
        <div className="absolute right-3 top-3 text-gray-400 text-sm">
          Loading...
        </div>
      )}

      {/* Hasil Pencarian (Dropdown) */}
      {results.length > 0 && (
        <div className="absolute z-10 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-xl max-h-60 overflow-y-auto">
          {results.map((product) => (
            <div key={product.id} className="flex items-center gap-3 p-3 hover:bg-blue-50 cursor-pointer border-b last:border-b-0">
              <img src={product.thumbnail} alt={product.title} className="w-10 h-10 object-cover rounded" />
              <div>
                <p className="font-bold text-sm text-gray-800">{product.title}</p>
                <p className="text-xs text-green-600 font-bold">${product.price}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}