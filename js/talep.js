const form = document.querySelector("form");
const malzeme = document.querySelector("#malzeme");
const adet = document.querySelector("#adet");
const liste = document.querySelector("#secilenler");
const mesaj = document.querySelector("#mesaj");
const secimler = [];
const urunler = urunleriOku();
for (const urun of urunler) {
    if (urun.stok > 0) malzeme.add(new Option(urun.ad + " · " + urun.kod, urun.kod));
}
if (urunler.some(u => u.kod === parametre.get("kod") && u.stok > 0)) {
    malzeme.value = parametre.get("kod");
}
function stokGoster() {
    const urun = urunler.find(u => u.kod === malzeme.value);
    bul("#kalan").textContent = urun ? "Örnek stok: " + urun.stok : "Stokta malzeme yok.";
    bul("#ekle").disabled = !urun;
}
malzeme.onchange = stokGoster;
stokGoster();

function listeyiGoster() {
    liste.textContent = "";
    secimler.forEach(function (urun, sira) {
        const satir = document.createElement("li");
        satir.textContent = urun.ad + " · " + urun.adet + " adet ";
        const cikar = document.createElement("button");
        cikar.type = "button";
        cikar.textContent = "Çıkar";
        cikar.addEventListener("click", function () {
            secimler.splice(sira, 1);
            listeyiGoster();
            mesaj.textContent = urun.ad + " çıkarıldı.";
        });
        satir.appendChild(cikar);
        liste.appendChild(satir);
    });
}

document.querySelector("#ekle").addEventListener("click", function () {
    const miktar = Number(adet.value);
    if (!Number.isSafeInteger(miktar) || miktar < 1) {
        mesaj.textContent = "Adet için pozitif bir tam sayı girin.";
        return;
    }
    const secilen = urunler.find(u => u.kod === malzeme.value);
    const onceki = secimler.find(function (urun) {
        return urun.kod === malzeme.value;
    });
    const toplam = miktar + (onceki ? onceki.adet : 0);
    if (!Number.isSafeInteger(toplam) || toplam > secilen.stok) {
        mesaj.textContent = "Adet sınırı aşıldı. Seçilen ürünün stok miktarını kontrol edin.";
        return;
    }
    if (onceki) {
        onceki.adet = toplam;
    } else {
        secimler.push({ kod: secilen.kod, ad: secilen.ad, adet: miktar });
    }
    listeyiGoster();
    mesaj.textContent = secilen.ad + " listeye eklendi.";
});

form.addEventListener("submit", function (olay) {
    olay.preventDefault();
    const ad = form.elements.ad.value.trim();
    const proje = form.elements.proje.value.trim();
    const amac = form.elements.amac.value.trim();
    if (!ad || !proje || !amac || secimler.length === 0) {
        mesaj.textContent = "Ad, proje ve kullanım amacını doldurun ve en az bir malzeme ekleyin.";
        return;
    }
    try {
        const guncel = urunleriOku();
        if (secimler.some(s => !guncel.some(u => u.kod === s.kod && u.ad === s.ad && u.stok >= s.adet))) {
            mesaj.textContent = "Katalog değişti. Sayfayı yenileyip seçimi kontrol edin.";
            return;
        }
        const kayitlar = JSON.parse(localStorage.getItem("mta-talepler") || "[]");
        kayitlar.push({ ad, proje, amac, malzemeler: secimler, durum: "Bekliyor" });
        localStorage.setItem("mta-talepler", JSON.stringify(kayitlar));
    } catch {
        mesaj.textContent = "Talep tarayıcıya kaydedilemedi.";
        return;
    }
    window.location.href = "talepler.html";
});
