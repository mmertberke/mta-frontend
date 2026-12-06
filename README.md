# Milli Teknoloji Atölyesi – Malzeme Takip Frontend

Ağ Tabanlı Programlamaya Giriş dersi için geliştirilen bu proje, öğrencinin atölyedeki malzemeleri incelemesini ve bir malzeme talebinde hangi bilgilerin gerektiğini görmesini sağlar. Katalog ve sayfa etkileşimleri tarayıcıda çalışır. Talep ve ürün kayıt ekranları henüz taslak aşamasındadır.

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
| [Talep formu](talep.html) | Proje, malzeme, adet ve kullanım amacı girilebilir. Formdan bağımsız sayaçta 1–8 sınırı denenebilir. Gönderme düğmesi pasiftir. |
| [Hakkında](hakkinda.html) | Projenin amacı, yapılan çalışmalar ve sonraki adımlar açıklanır. |
| [Rol seçimi](giris.html) | Her rol için ilgili sayfaya bağlantı sunar. |
| [Talepler](talepler.html) | Talep tablosunun boş hâlini gösterir. |
| [Ürün yönetimi](urun-yonetimi.html) | Ürün bilgileri girilebilir ve form temizlenebilir. Kaydetme düğmesi pasiftir. |

## Uygulama yapısı

Sayfalar HTML ile hazırlanmıştır. Ortak [CSS dosyası](css/stil.css) menüyü, kategori kartlarını, tablo ve form görünümünü düzenler. Menüde Flexbox, ana sayfadaki kartlarda Grid kullanılır. Ortak [tema kodu](js/uygulama.js) tüm sayfalarda aydınlık ve karanlık görünüm arasında geçiş sağlar.

[Katalog kodu](js/katalog.js) seçilen kategoriye göre tablodaki satır gruplarını gösterir veya gizler. Malzeme adları ve kodları HTML tablosuna elle aktarılmıştır. [Adet seçici](js/talep.js) her tıklamada alt ve üst sınırı kontrol eder. Sekiz adetlik sınır, sayaç için kullanılan örnek bir değerdir.

Tema, favori ve seçilen adet sayfa yenilendiğinde sıfırlanır. Sıradaki katalog çalışması, malzemeleri JavaScript dizisinden listelemek ve ad veya etiket koduyla aramaktır.
