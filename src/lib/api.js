// src/lib/api.js
const BASE_URL = 'https://dummyjson.com';

export const getProducts = async () => {
  // Fetch default di Next.js App Router bersifat statis (SSG)
  // kecuali kita tambahkan opsi { cache: 'no-store' }
  const res = await fetch(`${BASE_URL}/products?limit=10`);

  if (!res.ok) {
    throw new Error('Gagal mengambil data produk');
  }

  return res.json();
};