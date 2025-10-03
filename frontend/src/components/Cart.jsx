import React, { useState } from 'react';
import { cartItems, formatPrice } from '../data/mockData';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Separator } from './ui/separator';
import { Input } from './ui/input';
import { Trash2, Plus, Minus, ShoppingCart, ArrowLeft } from 'lucide-react';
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
    setItems(items.filter(item => item.id !== id));
    toast({
      title: "Produk dihapus",
      description: "Produk berhasil dihapus dari keranjang",
      variant: "destructive"
    });
  };

  const calculateTotal = () => {
    return items.reduce((total, item) => total + (item.harga * item.qty), 0);
  };

  const EmptyCart = () => (
    <div className="text-center py-16">
      <ShoppingCart className="mx-auto h-24 w-24 text-gray-300 mb-6" />
      <h3 className="text-2xl font-semibold text-gray-700 mb-4">Keranjang Belanja Kosong</h3>
      <p className="text-gray-500 mb-8">Belum ada produk yang ditambahkan ke keranjang</p>
      <Button size="lg" className="bg-orange-500 hover:bg-orange-600">
        <ArrowLeft className="mr-2 h-4 w-4" />
        Mulai Belanja
      </Button>
    </div>
  );

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="container mx-auto px-4 py-8">
          <div className="max-w-4xl mx-auto">
            <Card>
              <CardContent className="p-8">
                <EmptyCart />
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Keranjang Belanja</h1>
            <p className="text-gray-600">{items.length} produk dalam keranjang</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              {items.map((item) => (
                <Card key={item.id} className="overflow-hidden hover:shadow-md transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex flex-col sm:flex-row gap-4">
                      {/* Product Image */}
                      <div className="flex-shrink-0">
                        <img 
                          src={item.image} 
                          alt={item.nama}
                          className="w-32 h-32 object-cover rounded-lg border"
                        />
                      </div>
                      
                      {/* Product Info */}
                      <div className="flex-1 space-y-3">
                        <div>
                          <h3 className="font-semibold text-lg text-gray-900 mb-1">{item.nama}</h3>
                          <p className="text-sm text-gray-500">Kategori: {item.kategori}</p>
                          <p className="text-sm text-gray-500">Kode: {item.kode_produk}</p>
                        </div>
                        
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                          {/* Price */}
                          <div>
                            <p className="text-xl font-bold text-orange-600">{formatPrice(item.harga)}</p>
                            <p className="text-sm text-gray-500">per unit</p>
                          </div>
                          
                          {/* Quantity Controls */}
                          <div className="flex items-center gap-3">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => updateQuantity(item.id, item.qty - 1)}
                              disabled={item.qty <= 1}
                            >
                              <Minus className="h-4 w-4" />
                            </Button>
                            <Input
                              type="number"
                              value={item.qty}
                              onChange={(e) => updateQuantity(item.id, parseInt(e.target.value) || 1)}
                              className="w-16 text-center"
                              min="1"
                            />
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => updateQuantity(item.id, item.qty + 1)}
                              aria-label="Tambah jumlah"
                            >
                              <Plus className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                        
                        {/* Subtotal and Actions */}
                        <div className="flex items-center justify-between pt-3 border-t">
                          <div>
                            <p className="text-sm text-gray-500">Subtotal:</p>
                            <p className="text-lg font-semibold text-gray-900">
                              {formatPrice(item.harga * item.qty)}
                            </p>
                          </div>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => removeItem(item.id)}
                            className="text-red-600 hover:text-red-700 hover:bg-red-50"
                          >
                            <Trash2 className="h-4 w-4 mr-2" />
                            Hapus
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <Card className="sticky top-8">
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-4">Ringkasan Pesanan</h3>
                  
                  <div className="space-y-3">
                    {items.map((item) => (
                      <div key={item.id} className="flex justify-between text-sm">
                        <span className="text-gray-600">{item.nama} (x{item.qty})</span>
                        <span className="font-medium">{formatPrice(item.harga * item.qty)}</span>
                      </div>
                    ))}
                  </div>
                  
                  <Separator className="my-4" />
                  
                  <div className="flex justify-between items-center mb-6">
                    <span className="text-lg font-semibold">Total:</span>
                    <span className="text-2xl font-bold text-orange-600">
                      {formatPrice(calculateTotal())}
                    </span>
                  </div>
                  
                  <div className="space-y-3">
                    <Button className="w-full bg-orange-500 hover:bg-orange-600 text-white" size="lg">
                      Checkout Sekarang
                    </Button>
                    <Button variant="outline" className="w-full" size="lg">
                      <ArrowLeft className="mr-2 h-4 w-4" />
                      Lanjutkan Belanja
                    </Button>
                  </div>
                  
                  <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                    <div className="flex items-center gap-2 text-blue-800">
                      <ShoppingCart className="h-4 w-4" />
                      <span className="text-sm font-medium">Gratis Ongkir</span>
                    </div>
                    <p className="text-xs text-blue-600 mt-1">
                      Untuk pembelian di atas Rp 500.000
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;