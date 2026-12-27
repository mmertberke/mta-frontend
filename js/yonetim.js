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
        const favoriler = oku("mta-favoriler");
        const yeniFavoriler = favoriler.filter(kod => yeniListe.some(u => u.kod === kod));
        if (duzenlenen && yeniListe.length === urunler.length && favoriler.includes(duzenlenen.kod)) {
            const yeniKod = yeniListe[urunler.indexOf(duzenlenen)].kod;
            if (!yeniFavoriler.includes(yeniKod)) yeniFavoriler.push(yeniKod);
        }
        sakla("mta-urunler", yeniListe);
        sakla("mta-favoriler", yeniFavoriler);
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
    const sonuc = urunler.filter(u => eslesiyor(u, bul("#urun-ara").value));
    bul("#bos").hidden = sonuc.length > 0;
    bul("#bos").textContent = urunler.length ? "Eşleşen ürün yok." : "Katalog boş.";
    sonuc.forEach(urun => {
        const alan = satirEkle(tablo, [urun.kod, urun.ad, urun.kategori, urun.stok, ""])[4];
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

bul("#urun-ara").oninput = listele;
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
