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
const favoriler = new Set();
kategori.value = {"#elektronik":"Elektronik", "#el-aleti":"El aleti", "#olcum":"Ölçüm"}[location.hash] || "";

function katalog() {
    const tablo = bul("#urunler");
    tablo.replaceChildren();
    const aranan = ara.value.trim().toLocaleLowerCase("tr");
    for (const urun of urunleriOku()) {
        if (kategori.value && kategori.value !== urun.kategori) continue;
        if (!urun.ad.toLocaleLowerCase("tr").includes(aranan) &&
            !urun.kod.toLowerCase().includes(ara.value.trim().toLowerCase())) continue;
        const satir = tablo.insertRow();
        satir.insertCell().textContent = urun.kod;
        const ad = satir.insertCell();
        ad.textContent = urun.ad;
        if (urun.aciklama) ad.append(document.createElement("br"), urun.aciklama);
        satir.insertCell().textContent = urun.kategori;
        satir.insertCell().textContent = urun.stok;
        const islemler = satir.insertCell();
        const fav = dugme(islemler, favoriler.has(urun.kod) ? "★ Favoride" : "☆ Favori", () => {
            if (favoriler.has(urun.kod)) favoriler.delete(urun.kod);
            else favoriler.add(urun.kod);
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
ara.oninput = katalog;
kategori.onchange = katalog;
bul("#temizle").onclick = () => {
    kategori.value = "";
    ara.value = "";
    katalog();
};
katalog();
