const tablo = bul("#kayitlar");
const bilgi = bul("#bilgi");
const filtre = bul("#durum");
filtre.value = parametre.get("durum") || "";
filtre.onchange = listele;

function listele() {
    tablo.replaceChildren();
    bilgi.textContent = "";
    try {
        const talepler = oku("mta-talepler");
        talepler.forEach((talep, sira) => {
            if (filtre.value && filtre.value !== talep.durum) return;
            const satir = tablo.insertRow(0);
            satir.insertCell().textContent = talep.ad;
            satir.insertCell().textContent = talep.proje;
            const malzemeler = satir.insertCell();
            for (const urun of talep.malzemeler) {
                const metin = document.createElement("div");
                metin.textContent = urun.ad + " · " + urun.adet + " adet";
                malzemeler.append(metin);
            }
            satir.insertCell().textContent = talep.amac;
            const durum = satir.insertCell();
            durum.textContent = talep.durum;
            function degistir(yeni) {
                try {
                    const guncel = oku("mta-talepler");
                    if (JSON.stringify(guncel[sira]) !== JSON.stringify(talep)) {
                        listele();
                        bilgi.textContent = "Kayıt değişti. Güncel listeyi kontrol edin.";
                        return;
                    }
                    guncel[sira].durum = yeni;
                    sakla("mta-talepler", guncel);
                    listele();
                    bilgi.textContent = talep.proje + " · " + yeni;
                } catch {
                    bilgi.textContent = "Durum kaydedilemedi.";
                }
            }
            if (rol === "Koordinatör" && talep.durum === "Bekliyor") {
                dugme(durum, "Onayla", () => degistir("Onaylandı"));
                dugme(durum, "Reddet", () => degistir("Reddedildi"));
            }
            if (calisan && talep.durum === "Onaylandı") {
                dugme(durum, "Teslim et", () => degistir("Teslim edildi"));
            }
        });
        if (!tablo.rows.length) bilgi.textContent = "Gösterilecek talep yok.";
    } catch {
        bilgi.textContent = "Kayıtlar okunamadı.";
    }
}
listele();
