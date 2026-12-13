# Milli Teknoloji Atölyesi – Malzeme Takip Frontend

Ağ Tabanlı Programlamaya Giriş dersi için geliştirilen bu proje, öğrencinin atölyedeki malzemeleri incelemesini ve bir malzeme talebinde hangi bilgilerin gerektiğini görmesini sağlar. Katalog ve sayfa etkileşimleri tarayıcıda çalışır. Talepler tarayıcıya kaydedilir. Ürün yönetim formu taslak aşamasındadır.

[Haftalık proje videoları (Google Drive)](https://drive.google.com/drive/folders/1nHqEkPIJDxena66AmqkQlgVIuAqSx3EA)

## Çalıştırma

1. Proje klasörünü VS Code ile açın.
2. Live Server eklentisiyle `index.html` dosyasına sağ tıklayıp **Open with Live Server** seçin.
3. Açılan ana sayfadan **Malzemeler** bölümüne geçin. Live Server kullanmadan denemek için `index.html` dosyasını doğrudan tarayıcıda da açabilirsiniz.

## Sayfalar ve mevcut durum

| Sayfa | Ne yapılabilir? |
| --- | --- |
| [Ana sayfa](index.html) | Kategori kartlarıyla katalogdaki ilgili satıra gidilir. Duyuru düğmesi talep hazırlama notunu gösterir. |
| [Malzemeler](katalog.html) | Atölye listesinden seçilen altı malzemenin adı ve etiket kodu görülür. Tablo kategoriye göre süzülür. Jumper kablo seti favoriye eklenip çıkarılabilir. Tam listeye bu sayfadan ulaşılır. |
| [Talep formu](talep.html) | Malzemeler adediyle eklenip çıkarılır. Ad, proje ve kullanım amacı doldurulunca talep kaydedilir. |
| [Hakkında](hakkinda.html) | Projenin amacı, yapılan çalışmalar ve sonraki adımlar açıklanır. |
| [Rol seçimi](giris.html) | Her rol için ilgili sayfaya bağlantı sunar. |
| [Talepler](talepler.html) | Kaydedilen talepleri malzemeleri ve durumlarıyla listeler. |
| [Ürün yönetimi](urun-yonetimi.html) | Ürün bilgileri girilebilir ve form temizlenebilir. Kaydetme düğmesi pasiftir. |

## Uygulama yapısı

Sayfalar HTML ile hazırlanmıştır. Ortak [CSS dosyası](css/stil.css) menüyü, kategori kartlarını, tablo ve form görünümünü düzenler. Menüde Flexbox, ana sayfadaki kartlarda Grid kullanılır. Ortak [tema kodu](js/uygulama.js) tüm sayfalarda aydınlık ve karanlık görünüm arasında geçiş sağlar.

[Katalog kodu](js/katalog.js) seçilen kategoriye göre tablodaki satır gruplarını gösterir veya gizler. Malzeme adları ve kodları HTML tablosuna elle aktarılmıştır. [Talep formu](js/talep.js) pozitif tam sayı kontrolü yapar. Jumper kablo seti için talep başına örnek sınır sekiz adettir.

Kaydedilen talepler localStorage içinde tutulur ve aynı tarayıcı ve site adresinde yenilemeden sonra da görünür. Sıradaki katalog çalışması, malzemeleri JavaScript dizisinden listelemek ve ad veya etiket koduyla aramaktır.
