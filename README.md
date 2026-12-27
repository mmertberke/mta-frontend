# Milli Teknoloji Atölyesi – Malzeme Takip Frontend

Ağ Tabanlı Programlamaya Giriş dersinde geliştirilen bu frontend, malzeme talebini seçimden teslime kadar örnek verilerle gösterir.

[Haftalık proje videoları (Google Drive)](https://drive.google.com/drive/folders/1nHqEkPIJDxena66AmqkQlgVIuAqSx3EA)

## Çalıştırma

1. Proje klasörünü VS Code ile açın.
2. Live Server eklentisiyle `index.html` dosyasına sağ tıklayıp **Open with Live Server** seçin.
3. Açılan ana sayfadan **Malzemeler** bölümüne geçin. Tüm işlemleri aynı tarayıcı ve adres üzerinden deneyin.

## Katalog

İlk açılışta 11 kategoride 100 ürün çeşidi bulunur. Stoklar örnektir. Ana sayfadaki kategori bağlantıları kataloğu filtreler. Arama kutusunda ad, kod veya kategori kullanılabilir. Örneğin `Arduino Uno` veya `RO-021` aynı kartı bulur. İlk 15 sonuçtan sonra **Daha fazla göster** ile devam edebilirsiniz.

Önceki sürümden geçerken 94 yeni çeşit bir kez eklenir. Aynı kod veya adla kayıtlı ürünler korunur. Daha önce yapılan düzenlemeler nedeniyle tarayıcınızdaki toplam farklı olabilir.

## Kullanım

1. Öğrenci görünümünde Malzemeler sayfasında ad veya etiket kodu arayın. Kategoriyi seçip **Talep et** ile forma geçin.
2. Adedi girip **Malzemeyi ekle** düğmesine basın. Proje, ad soyad ve kullanım amacını doldurup kaydedin.
3. Rol seçimini açıp Koordinatör görünümünde bekleyen talebi onaylayın veya reddedin.
4. Çalışan görünümünde Talepler sayfasından onaylı kaydı teslim edin. Ürün yönetiminde benzersiz kodla malzeme ekleyebilir, düzenleyebilir veya silebilirsiniz.

## Veriler

Ürünler, favoriler, talepler ve tema aynı tarayıcı ve site adresinde localStorage içinde tutulur. Rol `sessionStorage` içinde sekmeye özel tutulur. Rol seçimi bir arayüz demosudur. Gerçek kullanıcı doğrulaması ve sunucu bağlantısı yoktur. Önceki talepler kayıt anındaki malzeme bilgilerini korur. Örnek stok talep başına üst sınırdır. Teslim işlemi yalnızca talebin durumunu günceller.

## Sunum için örnek akış

1. **Öğrenci** olarak katalogda `EN-004` arayın. Multimetreyi favorilere ekleyin. Sayfayı yenileyip favori filtresini açın.
2. **Talep et** ile forma geçin. Örnek stok 5 iken 6 adet eklemeyi deneyin. Uyarıdan sonra 2 adet ekleyin ve satırdaki eksi düğmesiyle 1 adede indirin.
3. Projeye “Çizgi İzleyen Robot”, kullanım amacına “Motor sürücüsünün besleme gerilimini ölçmek” yazın. Ad soyadı girip talebi kaydedin.
4. **Koordinatör** olarak Talepler sayfasında “Robot” arayın. Bekleyen kaydı onaylayın. **Çalışan** rolüne geçip aynı kaydı teslim edin.
5. Durum filtresinden **Teslim edildi** seçin. Pencereyi daraltıp tablo satırlarının nasıl kartlara dönüştüğünü gösterin.

## 9. hafta kontrolleri

- Boş kullanım amacı, geçersiz adet, stok aşımı, negatif stok ve tekrarlanan ürün kodu denendi.
- Boş katalog ve silinmiş ürün bağlantısı kontrol edildi. Geçersiz bağlantıda başka bir ürün otomatik seçilmiyor.
- Eski talepler tarih veya ürün kodu içermese de listeleniyor. Yeni kayıtlar bu iki bilgiyi de gösteriyor.
- Yedi sayfa Brave'de 320, 375, 768 ve 1366 piksel genişlikte yatay taşma açısından kontrol edildi.

## Talep raporu ve işlem geçmişi

**Talepler** ekranında arama ve durum filtresi hem tabloyu hem grafiği günceller. Özet, eşleşen taleplerdeki tüm malzemeleri sayar. Örneğin bir projede multimetreyle birlikte pil istenmişse multimetre aramasında o projenin eşleşen talebindeki piller de sayılır. Yalnızca teslim edilen miktarları görmek için **Teslim edildi** filtresini seçin.

- **İşlem geçmişi** ile bir talebin hangi rolde, ne zaman ve hangi duruma geçirildiğini görebilirsiniz. Önceden kaydedilmiş işlemler için tarih veya rol üretilmez.
- **Yazdır / PDF kaydet** ile filtrelenmiş özeti ve tabloyu tarayıcının yazdırma ekranına aktarabilirsiniz. Dosyayı paylaşmadan önce talep sahiplerinin adlarını kontrol edin.
- Aynı adreste açık başka bir sekmede talep değiştiğinde liste ve grafik otomatik yenilenir.
