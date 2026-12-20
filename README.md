# Milli Teknoloji Atölyesi – Malzeme Takip Frontend

Ağ Tabanlı Programlamaya Giriş dersinde geliştirilen bu frontend, malzeme talebini seçimden teslime kadar örnek verilerle gösterir.

[Haftalık proje videoları (Google Drive)](https://drive.google.com/drive/folders/1nHqEkPIJDxena66AmqkQlgVIuAqSx3EA)

## Çalıştırma

1. Proje klasörünü VS Code ile açın.
2. Live Server eklentisiyle `index.html` dosyasına sağ tıklayıp **Open with Live Server** seçin.
3. Açılan ana sayfadan **Malzemeler** bölümüne geçin. Live Server kullanmadan denemek için `index.html` dosyasını doğrudan tarayıcıda da açabilirsiniz.

## Kullanım

1. Öğrenci görünümünde Malzemeler sayfasında ad veya etiket kodu arayın. Kategoriyi seçip **Talep et** ile forma geçin.
2. Adedi girip **Malzemeyi ekle** düğmesine basın. Proje, ad soyad ve kullanım amacını doldurup kaydedin.
3. Rol seçimini açıp Koordinatör görünümünde bekleyen talebi onaylayın veya reddedin.
4. Çalışan görünümünde Talepler sayfasından onaylı kaydı teslim edin. Ürün yönetiminde benzersiz kodla malzeme ekleyebilir, düzenleyebilir veya silebilirsiniz.

## Veriler

Ürünler, talepler ve tema aynı tarayıcı ve site adresinde localStorage içinde tutulur. Rol sekmeye özeldir ve demo amaçlıdır. Önceki talepler kayıt anındaki malzeme bilgilerini korur. Örnek stok talep başına üst sınırdır. Teslim işlemi yalnızca talebin durumunu günceller.
