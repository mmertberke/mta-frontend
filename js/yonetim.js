const form = bul("form");
const mesaj = bul("#mesaj");
let duzenlenen = null;
let urunler = urunleriOku();

function kaydet(yeniListe, bilgi) {
    try {
        if (JSON.stringify(urunleriOku()) !== JSON.stringify(urunler)) {
            mesaj.textContent = "Ürünler başka bir sekmede değişti. Sayfayı yenileyin.";
            return;
        }
        sakla("mta-urunler", yeniListe);
    } catch {
        mesaj.textContent = "Ürünler kaydedilemedi.";
        return;
    }
    urunler = yeniListe;
    form.reset();
    mesaj.textContent = bilgi;
    listele();
}

function listele() {
    const tablo = bul("#urunler");
    tablo.replaceChildren();
    urunler.forEach(urun => {
        const satir = tablo.insertRow();
        for (const deger of [urun.kod, urun.ad, urun.kategori, urun.stok]) {
            satir.insertCell().textContent = deger;
        }
        const alan = satir.insertCell();
        dugme(alan, "Düzenle", () => {
            duzenlenen = urun;
            bul("#kod").value = urun.kod;
            bul("#urun").value = urun.ad;
            bul("#kategori").value = urun.kategori;
            bul("#stok").value = urun.stok;
            bul("#aciklama").value = urun.aciklama;
            bul("#kaydet").textContent = "Değişiklikleri kaydet";
            mesaj.textContent = "";
            bul("#kod").focus();
        });
        dugme(alan, "Sil", () => {
            if (confirm(urun.ad + " katalogdan silinsin mi?")) {
                kaydet(urunler.filter(u => u !== urun), "Ürün silindi.");
            }
        });
    });
}

form.onreset = () => {
    duzenlenen = null;
    bul("#kaydet").textContent = "Ürün ekle";
    mesaj.textContent = "";
};
form.onsubmit = olay => {
    olay.preventDefault();
    const kod = bul("#kod").value.trim().toUpperCase();
    const ad = bul("#urun").value.trim();
    const kategori = bul("#kategori").value;
    const stok = Number(bul("#stok").value);
    const aciklama = bul("#aciklama").value.trim();
    if (!kod || !ad || !kategori || !Number.isSafeInteger(stok) || stok < 0) {
        mesaj.textContent = "Ürün bilgilerini kontrol edin.";
        return;
    }
    if (urunler.some(u => u !== duzenlenen && u.kod === kod)) {
        mesaj.textContent = "Bu etiket kodu zaten kayıtlı.";
        return;
    }
    const yeni = {kod, ad, kategori, stok, aciklama};
    if (duzenlenen) kaydet(urunler.map(u => u === duzenlenen ? yeni : u), "Ürün güncellendi.");
    else kaydet([...urunler, yeni], "Ürün eklendi.");
};
listele();
