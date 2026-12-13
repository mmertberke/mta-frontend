const tablo = document.querySelector("#kayitlar");
const bilgi = document.querySelector("#bilgi");

try {
    const talepler = JSON.parse(localStorage.getItem("mta-talepler") || "[]");
    if (talepler.length === 0) {
        bilgi.textContent = "Henüz kayıtlı talep yok.";
    }
    talepler.forEach(function (talep) {
        const satir = tablo.insertRow();
        satir.insertCell().textContent = talep.ad;
        satir.insertCell().textContent = talep.proje;
        const malzemeler = satir.insertCell();
        talep.malzemeler.forEach(function (urun) {
            const satirMetni = document.createElement("div");
            satirMetni.textContent = urun.ad + " · " + urun.adet + " adet";
            malzemeler.appendChild(satirMetni);
        });
        satir.insertCell().textContent = talep.amac;
        satir.insertCell().textContent = talep.durum;
    });
} catch {
    bilgi.textContent = "Kayıtlar okunamadı.";
}
