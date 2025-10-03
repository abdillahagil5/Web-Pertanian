# 🛒 Cara Copy Paste Keranjang Belanja ke Proyek Anda

## 📋 File yang Perlu Dicopy

### 1. **keranjang.php** - File utama keranjang belanja

## 🔧 Langkah-langkah Integrasi

### **Step 1: Copy File**
```bash
# Copy file keranjang.php ke folder proyek Anda
cp keranjang.php /path/to/your/project/
```

### **Step 2: Sesuaikan Koneksi Database**
Buka `keranjang.php` dan edit bagian ini:
```php
// Uncomment dan sesuaikan dengan file koneksi Anda
// include 'koneksi.php';
```

### **Step 3: Ganti Query Database**
Cari bagian ini dan ganti dengan query database Anda:
```php
// CONTOH DATA DEMO - Ganti dengan data dari database Anda
$demo_items = [
    // Data demo ini...
];
```

Ganti dengan:
```php
if(isset($_SESSION['kd_cs'])){
    $kode_cs = $_SESSION['kd_cs'];
    $result = mysqli_query($conn, "SELECT k.id_keranjang as keranjang, k.kode_produk as kd, k.nama_produk as nama, k.qty as jml, p.image as gambar, p.harga as hrg FROM keranjang k join produk p on k.kode_produk=p.kode_produk WHERE kode_customer = '$kode_cs'");
    $no = 1;
    $hasil = 0;
    while($row = mysqli_fetch_assoc($result)){
```

### **Step 4: Aktifkan Fungsi Update & Delete**
Uncomment bagian ini untuk mengaktifkan update:
```php
// Update query - sesuaikan dengan database Anda
mysqli_query($conn, "UPDATE keranjang SET qty = '$qty' WHERE id_keranjang = '$id'");
```

Dan bagian delete:
```php
// Delete query - sesuaikan dengan database Anda
mysqli_query($conn, "DELETE FROM keranjang WHERE id_keranjang = '$id'");
```

### **Step 5: Sesuaikan Session Management**
Ganti bagian session sesuai sistem login Anda:
```php
if(isset($_SESSION['user'])){ // Sesuaikan nama session
    $kode_cs = $_SESSION['kd_cs']; // Sesuaikan key session
```

## 🎨 Kustomisasi Tampilan

### **Mengubah Warna Header**
Edit CSS di bagian `<style>`:
```css
.cart-header {
    border-bottom: 4px solid #ff8680; /* Ubah warna ini */
}
```

### **Mengubah Ukuran Gambar Produk**
```css
.product-image {
    width: 100px;  /* Ubah lebar */
    height: 100px; /* Ubah tinggi */
}
```

## 📁 Struktur Database yang Dibutuhkan

### **Tabel keranjang**
```sql
CREATE TABLE keranjang (
    id_keranjang INT PRIMARY KEY AUTO_INCREMENT,
    kode_customer VARCHAR(50),
    kode_produk VARCHAR(50),
    nama_produk VARCHAR(255),
    qty INT
);
```

### **Tabel produk**
```sql
CREATE TABLE produk (
    id INT PRIMARY KEY AUTO_INCREMENT,
    kode_produk VARCHAR(50),
    nama VARCHAR(255),
    harga DECIMAL(15,0),
    image VARCHAR(255)
);
```

## 🔗 File Pendukung yang Mungkin Dibutuhkan

1. **koneksi.php** - File koneksi database
2. **index.php** - Halaman utama toko
3. **checkout.php** - Halaman checkout
4. **login.php** - Halaman login

## ⚠️ Catatan Penting

1. **Bootstrap**: File sudah menggunakan Bootstrap 5.3.0 dari CDN
2. **Font Awesome**: Uncomment dan ganti dengan kit Font Awesome Anda
3. **Session**: Pastikan `session_start()` dipanggil di awal file
4. **Security**: Tambahkan validasi input dan prepared statements untuk keamanan
5. **Responsive**: Sudah responsive dengan Bootstrap classes

## 🚀 Testing

1. Pastikan database terkoneksi
2. Login sebagai user
3. Tambah produk ke keranjang
4. Test fungsi update quantity
5. Test fungsi delete item
6. Test checkout

## 💡 Tips Tambahan

- Gunakan `prepared statements` untuk keamanan database
- Tambahkan `CSRF token` untuk keamanan form
- Implementasi `pagination` jika keranjang banyak item
- Tambahkan `loading states` untuk UX yang lebih baik

---
*File ini siap digunakan dan hanya perlu disesuaikan dengan struktur database dan sistem Anda!* 🎉