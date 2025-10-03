export const cartItems = [
  {
    id: 1,
    kode_produk: 'ELEC001',
    nama: 'iPhone 15 Pro Max 256GB',
    harga: 18500000,
    qty: 1,
    image: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400&h=400&fit=crop',
    kategori: 'Elektronik'
  },
  {
    id: 2,
    kode_produk: 'BOOK001',
    nama: 'Atomic Habits - James Clear',
    harga: 185000,
    qty: 2,
    image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=400&fit=crop',
    kategori: 'Buku'
  },
  {
    id: 3,
    kode_produk: 'FASH001',
    nama: 'Kaos Polos Premium Cotton',
    harga: 125000,
    qty: 3,
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop',
    kategori: 'Fashion'
  },
  {
    id: 4,
    kode_produk: 'ELEC002',
    nama: 'MacBook Air M3 13-inch',
    harga: 16500000,
    qty: 1,
    image: 'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=400&h=400&fit=crop',
    kategori: 'Elektronik'
  },
  {
    id: 5,
    kode_produk: 'HOME001',
    nama: 'Smart Coffee Maker',
    harga: 2800000,
    qty: 1,
    image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=400&h=400&fit=crop',
    kategori: 'Rumah Tangga'
  }
];

export const formatPrice = (price) => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0
  }).format(price);
};