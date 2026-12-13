const form = document.querySelector("form");
const malzeme = document.querySelector("#malzeme");
const adet = document.querySelector("#adet");
const liste = document.querySelector("#secilenler");
const mesaj = document.querySelector("#mesaj");
const secimler = [];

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
    const onceki = secimler.find(function (urun) {
        return urun.ad === malzeme.value;
    });
    const toplam = miktar + (onceki ? onceki.adet : 0);
    if (!Number.isSafeInteger(toplam) || (malzeme.selectedIndex === 0 && toplam > 8)) {
        mesaj.textContent = "Adet sınırı aşıldı. Kablo seti için örnek sınır 8 adettir.";
        return;
    }
    if (onceki) {
        onceki.adet = toplam;
    } else {
        secimler.push({ ad: malzeme.value, adet: miktar });
    }
    listeyiGoster();
    mesaj.textContent = malzeme.value + " listeye eklendi.";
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
        const kayitlar = JSON.parse(localStorage.getItem("mta-talepler") || "[]");
        kayitlar.push({ ad, proje, amac, malzemeler: secimler, durum: "Bekliyor" });
        localStorage.setItem("mta-talepler", JSON.stringify(kayitlar));
    } catch {
        mesaj.textContent = "Talep tarayıcıya kaydedilemedi.";
        return;
    }
    window.location.href = "talepler.html";
});
