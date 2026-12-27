const form = document.querySelector("form");
const malzeme = document.querySelector("#malzeme");
const adet = document.querySelector("#adet");
const liste = document.querySelector("#secilenler");
const mesaj = document.querySelector("#mesaj");
const secimler = [];
const urunler = urunleriOku();
function secenekler() {
    const sorgu = bul("#malzeme-ara").value;
    const onceki = malzeme.value;
    malzeme.replaceChildren();
    for (const urun of urunler) {
        if (urun.stok > 0 && eslesiyor(urun, sorgu)) {
            malzeme.add(new Option(urun.ad + " · " + urun.kod, urun.kod));
        }
    }
    if ([...malzeme.options].some(o => o.value === onceki)) malzeme.value = onceki;
    else if (sorgu && malzeme.options.length > 1) {
        malzeme.add(new Option("Malzeme seçin", ""), 0);
        malzeme.value = "";
    }
}
bul("#malzeme-ara").oninput = () => {
    secenekler();
    stokGoster();
};
secenekler();
if (parametre.has("kod")) {
    malzeme.value = parametre.get("kod");
    if (!malzeme.value) {
        malzeme.add(new Option("Seçilen ürün artık mevcut değil", ""), 0);
        malzeme.value = "";
    }
}
function stokGoster() {
    const urun = urunler.find(u => u.kod === malzeme.value);
    bul("#kalan").textContent = urun ? "Örnek stok: " + urun.stok : malzeme.options.length > 1 ? "Başka bir ürün seçin." : bul("#malzeme-ara").value ? "Stokta eşleşen ürün yok." : "Stokta malzeme yok.";
    bul("#ekle").disabled = !urun;
}
malzeme.onchange = stokGoster;
stokGoster();

function listeyiGoster() {
    liste.textContent = "";
    mesaj.textContent = "";
    secimler.forEach(function (urun, sira) {
        const satir = document.createElement("li");
        const etiket = document.createElement("span");
        etiket.textContent = urun.kod + " · " + urun.ad;
        satir.append(etiket);
        const stok = urunler.find(u => u.kod === urun.kod).stok;
        const azalt = dugme(satir, "−", () => {
            urun.adet--;
            listeyiGoster();
        });
        azalt.disabled = urun.adet <= 1;
        azalt.setAttribute("aria-label", urun.ad + " azalt");
        satir.append(urun.adet + " adet");
        const artir = dugme(satir, "+", () => {
            urun.adet++;
            listeyiGoster();
        });
        artir.disabled = urun.adet >= stok;
        artir.setAttribute("aria-label", urun.ad + " artır");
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
    adet.value = 1;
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
        const kayitlar = oku("mta-talepler");
        const tarih = new Date().toISOString();
        const gecmis = [{ tarih, rol, durum: "Bekliyor" }];
        kayitlar.push({ tarih, gecmis, ad, proje, amac, malzemeler: secimler, durum: "Bekliyor" });
        sakla("mta-talepler", kayitlar);
        form.querySelector("button[type=submit]").disabled = true;
    } catch {
        mesaj.textContent = "Talep tarayıcıya kaydedilemedi.";
        return;
    }
    window.location.href = "talepler.html";
});
