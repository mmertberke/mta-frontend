const bilgiDugmesi = document.querySelector("#bilgi-dugmesi");
const kullanimBilgisi = document.querySelector("#kullanim-bilgisi");

bilgiDugmesi.addEventListener("click", function () {
    kullanimBilgisi.classList.toggle("gizli");

    if (kullanimBilgisi.classList.contains("gizli")) {
        bilgiDugmesi.textContent = "Kullanım bilgilerini göster";
    } else {
        bilgiDugmesi.textContent = "Kullanım bilgilerini gizle";
    }
});

const kategori = bul("#kategori");
const ara = bul("#ara");
const favoriler = new Set(oku("mta-favoriler"));
kategori.value = {"#elektronik":"Elektronik", "#el-aleti":"El aleti", "#olcum":"Ölçüm"}[location.hash] || "";

function katalog() {
    const tablo = bul("#urunler");
    tablo.replaceChildren();
    const aranan = aramaMetni(ara.value);
    for (const urun of urunleriOku()) {
        if (kategori.value && kategori.value !== urun.kategori) continue;
        if (!aramaMetni(urun.ad).includes(aranan) && !aramaMetni(urun.kod).includes(aranan)) continue;
        if (bul("#favoriler").checked && !favoriler.has(urun.kod)) continue;
        const hucreler = satirEkle(tablo, [urun.kod, urun.ad, urun.kategori, urun.stok || "Tükendi", ""]);
        if (urun.aciklama) hucreler[1].append(document.createElement("br"), urun.aciklama);
        const islemler = hucreler[4];
        const fav = dugme(islemler, favoriler.has(urun.kod) ? "★ Favoride" : "☆ Favori", () => {
            if (favoriler.has(urun.kod)) favoriler.delete(urun.kod);
            else favoriler.add(urun.kod);
            sakla("mta-favoriler", [...favoriler]);
            if (bul("#favoriler").checked) katalog();
            fav.textContent = favoriler.has(urun.kod) ? "★ Favoride" : "☆ Favori";
        });
        if (ogrenci && urun.stok > 0) {
            const link = document.createElement("a");
            link.href = "talep.html?kod=" + encodeURIComponent(urun.kod);
            link.textContent = "Talep et";
            islemler.append(link);
        }
    }
    bul("#sonuc").textContent = tablo.rows.length ? tablo.rows.length + " malzeme" : "Eşleşen malzeme bulunamadı.";
}
bul("#favoriler").onchange = katalog;
ara.oninput = katalog;
kategori.onchange = katalog;
bul("#temizle").onclick = () => {
    bul("#favoriler").checked = false;
    kategori.value = "";
    ara.value = "";
    katalog();
};
katalog();
