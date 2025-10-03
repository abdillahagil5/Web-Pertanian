import React, { useState } from 'react';
import { cartItems, formatPrice } from '../data/mockData';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { useToast } from '../hooks/use-toast';

const Cart = () => {
  const [items, setItems] = useState(cartItems);
  const { toast } = useToast();

  const updateQuantity = (id, newQty) => {
    if (newQty < 1) return;
    setItems(items.map(item => 
      item.id === id ? { ...item, qty: newQty } : item
    ));
    toast({
      title: "Keranjang diperbarui",
      description: "Jumlah produk berhasil diperbarui",
    });
  };

  const removeItem = (id) => {
    const confirmed = window.confirm('Yakin ingin dihapus ?');
    if (confirmed) {
      setItems(items.filter(item => item.id !== id));
      toast({
        title: "Produk dihapus",
        description: "Produk berhasil dihapus dari keranjang",
        variant: "destructive"
      });
    }
  };

  const calculateTotal = () => {
    return items.reduce((total, item) => total + (item.harga * item.qty), 0);
  };

  return (
    <div className="min-h-screen bg-white" style={{ paddingBottom: '300px' }}>
      <div className="container mx-auto px-4 py-8">
        {/* Header with underline */}
        <h2 className="text-2xl font-bold mb-6" style={{ width: '100%', borderBottom: '4px solid #ff8680', paddingBottom: '8px' }}>
          <b>Keranjang</b>
        </h2>
        
        {/* Traditional Table */}
        <div className="overflow-x-auto">
          <table className="w-full table-auto border-collapse">
            {items.length > 0 ? (
              <>
                <thead>
                  <tr className="bg-gray-50">
                    <th className="border px-4 py-3 text-left font-semibold">No</th>
                    <th className="border px-4 py-3 text-left font-semibold">Image</th>
                    <th className="border px-4 py-3 text-left font-semibold">Nama</th>
                    <th className="border px-4 py-3 text-left font-semibold">Harga</th>
                    <th className="border px-4 py-3 text-left font-semibold">Qty</th>
                    <th className="border px-4 py-3 text-left font-semibold">SubTotal</th>
                    <th className="border px-4 py-3 text-left font-semibold">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {items.map((item, index) => (
                    <tr key={item.id} className="hover:bg-gray-50">
                      <td className="border px-4 py-3 font-medium">{index + 1}</td>
                      <td className="border px-4 py-3">
                        <img 
                          src={item.image} 
                          alt={item.nama}
                          className="w-24 h-24 object-cover rounded"
                        />
                      </td>
                      <td className="border px-4 py-3">
                        <div>
                          <div className="font-medium">{item.nama}</div>
                          <div className="text-sm text-gray-500">Kategori: {item.kategori}</div>
                          <div className="text-sm text-gray-500">Kode: {item.kode_produk}</div>
                        </div>
                      </td>
                      <td className="border px-4 py-3 font-medium">
                        {formatPrice(item.harga)}
                      </td>
                      <td className="border px-4 py-3">
                        <Input
                          type="number"
                          value={item.qty}
                          onChange={(e) => updateQuantity(item.id, parseInt(e.target.value) || 1)}
                          className="w-20 text-center"
                          min="1"
                        />
                      </td>
                      <td className="border px-4 py-3 font-medium">
                        {formatPrice(item.harga * item.qty)}
                      </td>
                      <td className="border px-4 py-3">
                        <div className="flex gap-2">
                          <Button 
                            variant="default"
                            size="sm"
                            className="bg-yellow-500 hover:bg-yellow-600 text-white"
                            onClick={() => updateQuantity(item.id, item.qty)}
                          >
                            Update
                          </Button>
                          <Button 
                            variant="destructive"
                            size="sm"
                            onClick={() => removeItem(item.id)}
                          >
                            Delete
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  
                  {/* Grand Total Row */}
                  <tr>
                    <td colSpan="7" className="border px-4 py-3 text-right font-bold bg-gray-50">
                      Grand Total = {formatPrice(calculateTotal())}
                    </td>
                  </tr>
                  
                  {/* Action Buttons Row */}
                  <tr>
                    <td colSpan="7" className="border px-4 py-3 text-right">
                      <div className="flex justify-end gap-3">
                        <Button 
                          className="bg-green-600 hover:bg-green-700 text-white"
                          onClick={() => window.location.href = '/'}
                        >
                          Lanjutkan Belanja
                        </Button>
                        <Button 
                          className="bg-blue-600 hover:bg-blue-700 text-white"
                          onClick={() => alert('Checkout functionality - akan diimplementasi dengan backend')}
                        >
                          Checkout
                        </Button>
                      </div>
                    </td>
                  </tr>
                </tbody>
              </>
            ) : (
              <>
                <thead>
                  <tr className="bg-gray-50">
                    <th className="border px-4 py-3 text-left font-semibold">No</th>
                    <th className="border px-4 py-3 text-left font-semibold">Image</th>
                    <th className="border px-4 py-3 text-left font-semibold">Nama</th>
                    <th className="border px-4 py-3 text-left font-semibold">Harga</th>
                    <th className="border px-4 py-3 text-left font-semibold">Qty</th>
                    <th className="border px-4 py-3 text-left font-semibold">SubTotal</th>
                    <th className="border px-4 py-3 text-left font-semibold">Action</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td colSpan="7" className="border px-4 py-8 text-center bg-yellow-100">
                      <h5 className="text-lg font-bold">
                        <b>KERANJANG BELANJA ANDA KOSONG</b>
                      </h5>
                    </td>
                  </tr>
                </tbody>
              </>
            )}
          </table>
        </div>
      </div>
    </div>
  );
};

export default Cart;