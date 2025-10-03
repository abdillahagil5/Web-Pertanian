<?php
// Contoh session dan koneksi database - sesuaikan dengan sistem Anda
session_start();
// include 'koneksi.php'; // Uncomment dan sesuaikan dengan file koneksi Anda

// Proses Update Quantity
if(isset($_POST['submit1'])){
    $id = $_POST['id'];
    $qty = $_POST['qty'];
    // Update query - sesuaikan dengan database Anda
    // mysqli_query($conn, "UPDATE keranjang SET qty = '$qty' WHERE id_keranjang = '$id'");
    echo "<script>alert('Quantity berhasil diupdate!');</script>";
}

// Proses Delete Item
if(isset($_GET['del']) && isset($_GET['id'])){
    $id = $_GET['id'];
    // Delete query - sesuaikan dengan database Anda
    // mysqli_query($conn, "DELETE FROM keranjang WHERE id_keranjang = '$id'");
    echo "<script>alert('Item berhasil dihapus!');</script>";
}
?>

<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Keranjang Belanja</title>
    <!-- Bootstrap CSS -->
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">
    <style>
        .cart-header {
            width: 100%;
            border-bottom: 4px solid #ff8680;
            padding-bottom: 8px;
            margin-bottom: 20px;
        }
        .container {
            padding-bottom: 300px;
        }
        .product-image {
            width: 100px;
            height: 100px;
            object-fit: cover;
            border-radius: 8px;
        }
        .qty-input {
            width: 80px;
            text-align: center;
        }
        .empty-cart {
            background-color: #fff3cd;
            color: #856404;
            font-weight: bold;
            text-align: center;
            padding: 30px;
        }
        .btn-action {
            margin: 2px;
        }
    </style>
</head>
<body>
    <div class="container mt-4">
        <h2 class="cart-header"><b>Keranjang</b></h2>
        
        <table class="table table-striped table-bordered">
            <?php 
            // Cek session user - sesuaikan dengan sistem login Anda
            if(isset($_SESSION['user'])){
                $kode_cs = $_SESSION['kd_cs'] ?? 'DEMO001'; // Default untuk demo
                
                // Cek jumlah keranjang - ganti dengan query database Anda
                // $cek = mysqli_query($conn, "SELECT * FROM keranjang WHERE kode_customer = '$kode_cs'");
                // $jml = mysqli_num_rows($cek);
                $jml = 3; // Demo: anggap ada 3 item
                
                if($jml > 0){
            ?>
                    <thead class="table-dark">
                        <tr>
                            <th scope="col">No</th>
                            <th scope="col">Image</th>
                            <th scope="col">Nama</th>
                            <th scope="col">Harga</th>
                            <th scope="col">Qty</th>
                            <th scope="col">SubTotal</th>
                            <th scope="col">Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        <?php 
                        // Query database Anda - contoh struktur:
                        /*
                        if(isset($_SESSION['kd_cs'])){
                            $kode_cs = $_SESSION['kd_cs'];
                            $result = mysqli_query($conn, "SELECT k.id_keranjang as keranjang, k.kode_produk as kd, k.nama_produk as nama, k.qty as jml, p.image as gambar, p.harga as hrg FROM keranjang k join produk p on k.kode_produk=p.kode_produk WHERE kode_customer = '$kode_cs'");
                            $no = 1;
                            $hasil = 0;
                            while($row = mysqli_fetch_assoc($result)){
                        */
                        
                        // CONTOH DATA DEMO - Ganti dengan data dari database Anda
                        $demo_items = [
                            [
                                'keranjang' => 1,
                                'nama' => 'iPhone 15 Pro Max 256GB',
                                'gambar' => 'https://via.placeholder.com/100x100/000000/FFFFFF?text=iPhone',
                                'hrg' => 18500000,
                                'jml' => 1
                            ],
                            [
                                'keranjang' => 2,
                                'nama' => 'MacBook Air M3 13-inch',
                                'gambar' => 'https://via.placeholder.com/100x100/0066CC/FFFFFF?text=MacBook',
                                'hrg' => 16500000,
                                'jml' => 1
                            ],
                            [
                                'keranjang' => 3,
                                'nama' => 'Smart Coffee Maker',
                                'gambar' => 'https://via.placeholder.com/100x100/8B4513/FFFFFF?text=Coffee',
                                'hrg' => 2800000,
                                'jml' => 2
                            ]
                        ];
                        
                        $no = 1;
                        $hasil = 0;
                        foreach($demo_items as $row){
                            // Untuk database asli, gunakan while($row = mysqli_fetch_assoc($result)){
                        ?>
                        <tr>
                            <form action="<?php echo $_SERVER['PHP_SELF']; ?>" method="POST">
                                <input type="hidden" name="id" value="<?php echo $row['keranjang']; ?>">
                                <th scope="row"><?= $no; ?></th>
                                <td>
                                    <img src="<?= $row['gambar']; ?>" class="product-image" alt="<?= $row['nama']; ?>">
                                </td>
                                <td>
                                    <strong><?= $row['nama']; ?></strong><br>
                                    <small class="text-muted">Kode: PROD00<?= $row['keranjang']; ?></small>
                                </td>
                                <td>
                                    <strong>Rp <?= number_format($row['hrg'], 0, ',', '.'); ?></strong>
                                </td>
                                <td>
                                    <input type="number" name="qty" class="form-control qty-input" value="<?= $row['jml']; ?>" min="1">
                                </td>
                                <td>
                                    <strong>Rp <?= number_format($row['hrg'] * $row['jml'], 0, ',', '.'); ?></strong>
                                </td>
                                <td>
                                    <button type="submit" name="submit1" class="btn btn-warning btn-sm btn-action">Update</button>
                                    <a href="keranjang.php?del=1&id=<?= $row['keranjang']; ?>" 
                                       class="btn btn-danger btn-sm btn-action" 
                                       onclick="return confirm('Yakin ingin dihapus ?')">Delete</a>
                                </td>
                            </form>
                        </tr>
                        <?php 
                            $sub = $row['hrg'] * $row['jml'];
                            $hasil += $sub;
                            $no++;
                        } // End foreach (atau end while untuk database asli)
                        ?>
                        
                        <!-- Grand Total Row -->
                        <tr class="table-secondary">
                            <td colspan="7" class="text-end fw-bold fs-5">
                                Grand Total = Rp <?= number_format($hasil, 0, ',', '.'); ?>
                            </td>
                        </tr>
                        
                        <!-- Action Buttons Row -->
                        <tr>
                            <td colspan="7" class="text-end">
                                <a href="index.php" class="btn btn-success btn-lg me-2">
                                    <i class="fas fa-shopping-cart"></i> Lanjutkan Belanja
                                </a>
                                <a href="checkout.php?kode_cs=<?= $kode_cs; ?>" class="btn btn-primary btn-lg">
                                    <i class="fas fa-credit-card"></i> Checkout
                                </a>
                            </td>
                        </tr>
                        
                <?php 
                } else {
                    // Keranjang kosong
                ?>
                    <thead class="table-dark">
                        <tr>
                            <th scope="col">No</th>
                            <th scope="col">Image</th>
                            <th scope="col">Nama</th>
                            <th scope="col">Harga</th>
                            <th scope="col">Qty</th>
                            <th scope="col">SubTotal</th>
                            <th scope="col">Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td colspan="7" class="empty-cart">
                                <h5><b>KERANJANG BELANJA ANDA KOSONG</b></h5>
                                <p class="mt-2 mb-0">Silakan pilih produk untuk mulai berbelanja</p>
                            </td>
                        </tr>
                    </tbody>
                <?php
                }
            } else {
                // User belum login
            ?>
                <thead class="table-dark">
                    <tr>
                        <th scope="col">No</th>
                        <th scope="col">Image</th>
                        <th scope="col">Nama</th>
                        <th scope="col">Harga</th>
                        <th scope="col">Qty</th>
                        <th scope="col">SubTotal</th>
                        <th scope="col">Action</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td colspan="7" class="text-center bg-danger text-white p-4">
                            <h5><b>SILAHKAN LOGIN TERLEBIH DAHULU SEBELUM BERBELANJA</b></h5>
                            <a href="login.php" class="btn btn-light mt-2">Login Sekarang</a>
                        </td>
                    </tr>
                </tbody>
            <?php
            }
            ?>
        </table>
    </div>

    <!-- Bootstrap JS -->
    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js"></script>
    <!-- Font Awesome for icons -->
    <script src="https://kit.fontawesome.com/your-fontawesome-kit.js" crossorigin="anonymous"></script>
</body>
</html>