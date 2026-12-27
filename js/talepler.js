const tablo = bul("#kayitlar");
const bilgi = bul("#bilgi");
const filtre = bul("#durum");
filtre.value = parametre.get("durum") || "";
filtre.onchange = listele;
bul("#arama").oninput = listele;

function listele() {
    tablo.replaceChildren();
    bul("#rapor").hidden = true;
    const sonuc = [];
    const aranan = aramaMetni(bul("#arama").value);
    bilgi.textContent = "";
    try {
        const talepler = oku("mta-talepler");
        talepler.forEach((talep, sira) => {
            if (filtre.value && filtre.value !== talep.durum) return;
            const metin = [talep.ad, talep.proje, ...talep.malzemeler.map(u => u.ad + " " + (u.kod || ""))];
            if (!aramaMetni(metin.join(" ")).includes(aranan)) return;
            sonuc.push(talep);
            const hucreler = satirEkle(tablo, [talep.ad, talep.proje, "", talep.amac, ""], 0);
            if (talep.tarih) {
                const tarih = document.createElement("small");
                tarih.textContent = new Date(talep.tarih).toLocaleDateString("tr-TR");
                hucreler[0].append(tarih);
            }
            const malzemeler = hucreler[2];
            for (const urun of talep.malzemeler) {
                const metin = document.createElement("div");
                metin.textContent = urun.ad + " · " + urun.adet + " adet";
                if (urun.kod) {
                    const kod = document.createElement("small");
                    kod.textContent = urun.kod;
                    metin.append(kod);
                }
                malzemeler.append(metin);
            }
            const durum = hucreler[4];
            const etiket = document.createElement("strong");
            etiket.dataset.durum = talep.durum;
            etiket.textContent = talep.durum;
            durum.append(etiket);
            function degistir(yeni) {
                try {
                    const guncel = oku("mta-talepler");
                    if (JSON.stringify(guncel[sira]) !== JSON.stringify(talep)) {
                        listele();
                        bilgi.textContent = "Kayıt değişti. Güncel listeyi kontrol edin.";
                        return;
                    }
                    const kayit = guncel[sira];
                    kayit.gecmis = gecmisiOku(kayit);
                    kayit.gecmis.push({ tarih: new Date().toISOString(), rol, durum: yeni });
                    kayit.durum = yeni;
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
            gecmisiGoster(durum, talep);
        });
        raporla(sonuc);
        if (!tablo.rows.length) bilgi.textContent = "Gösterilecek talep yok.";
    } catch {
        bilgi.textContent = "Kayıtlar okunamadı.";
    }
}

function gecmisiOku(talep) {
    if (talep.gecmis) return talep.gecmis;
    // Eski kayıtlarda işlem zamanı ve rol bilgisi tutulmuyordu.
    return [{ durum: talep.durum }];
}

function gecmisiGoster(alan, talep) {
    const detay = document.createElement("details");
    const baslik = document.createElement("summary");
    baslik.textContent = "İşlem geçmişi";
    detay.append(baslik);
    for (const adim of gecmisiOku(talep)) {
        const satir = document.createElement("small");
        const zaman = adim.tarih ? new Date(adim.tarih).toLocaleString("tr-TR") : "Eski kayıt";
        satir.textContent = [zaman, adim.rol, adim.durum].filter(Boolean).join(" · ");
        detay.append(satir);
    }
    alan.append(detay);
}

function raporla(sonuc) {
    const grafik = bul("#grafik");
    grafik.replaceChildren();
    if (!sonuc.length) return;

    const toplamlar = new Map();
    let adet = 0;
    for (const talep of sonuc) {
        for (const urun of talep.malzemeler) {
            const anahtar = urun.kod || urun.ad;
            if (!toplamlar.has(anahtar)) toplamlar.set(anahtar, { ad: urun.ad, adet: 0 });
            toplamlar.get(anahtar).adet += urun.adet;
            adet += urun.adet;
        }
    }

    const sirali = [...toplamlar.values()].sort((a, b) => b.adet - a.adet);
    for (const urun of sirali.slice(0, 5)) {
        const satir = document.createElement("div");
        const isim = document.createElement("span");
        isim.textContent = urun.ad;
        const cubuk = document.createElement("progress");
        cubuk.max = sirali[0].adet;
        cubuk.value = urun.adet;
        cubuk.setAttribute("aria-label", urun.ad);
        const sayi = document.createElement("strong");
        sayi.textContent = urun.adet + " adet";
        satir.append(isim, cubuk, sayi);
        grafik.append(satir);
    }
    const arama = bul("#arama").value.trim();
    bul("#toplam").textContent = [filtre.value || "Tüm durumlar", arama, sonuc.length + " talep",
        toplamlar.size + " çeşit", adet + " adet"].filter(Boolean).join(" · ");
    bul("#rapor").hidden = false;
}

bul("#yazdir").onclick = () => window.print();
window.addEventListener("storage", olay => {
    if (olay.key === "mta-talepler" || olay.key === null) listele();
});
listele();
