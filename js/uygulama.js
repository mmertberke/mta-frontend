const ornekler = [
    {
        "kod": "EE-001-06",
        "ad": "TÜBİTAK X0524 jumper kablo seti",
        "kategori": "Elektronik",
        "stok": 8,
        "aciklama": ""
    },
    {
        "kod": "EE-002-01",
        "ad": "Duracell AA kalem pil",
        "kategori": "Elektronik",
        "stok": 12,
        "aciklama": ""
    },
    {
        "kod": "AE-001-04",
        "ad": "İzeltaş yan keski",
        "kategori": "El aleti",
        "stok": 4,
        "aciklama": ""
    },
    {
        "kod": "AE-002-05",
        "ad": "İzeltaş kargaburun",
        "kategori": "El aleti",
        "stok": 6,
        "aciklama": ""
    },
    {
        "kod": "EN-004-01",
        "ad": "UNI-T dijital multimetre",
        "kategori": "Ölçüm",
        "stok": 5,
        "aciklama": ""
    },
    {
        "kod": "EN-003-01",
        "ad": "UNI-T dijital pens ampermetre",
        "kategori": "Ölçüm",
        "stok": 3,
        "aciklama": ""
    }
];

// Grup kodları ürün çeşidini belirtir. Stoklar yalnızca demo içindir.
const ekMalzemeler = [
    {"kod": "RO-003", "ad": "Raspberry Pi 5", "kategori": "Robotik", "stok": 3, "aciklama": ""},
    {"kod": "RO-004", "ad": "ESP32 geliştirme kartı", "kategori": "Robotik", "stok": 8, "aciklama": ""},
    {"kod": "RO-005", "ad": "WeMos ESP8266", "kategori": "Robotik", "stok": 5, "aciklama": ""},
    {"kod": "RO-007", "ad": "Raspberry Pi Pico H", "kategori": "Robotik", "stok": 4, "aciklama": ""},
    {"kod": "RO-010", "ad": "Arduino Nano", "kategori": "Robotik", "stok": 10, "aciklama": ""},
    {"kod": "RO-021", "ad": "Arduino Uno", "kategori": "Robotik", "stok": 8, "aciklama": ""},
    {"kod": "RO-012", "ad": "Waveshare 0,96 inç OLED ekran", "kategori": "Robotik", "stok": 4, "aciklama": ""},
    {"kod": "RO-028", "ad": "MG996R servo motor", "kategori": "Robotik", "stok": 4, "aciklama": ""},
    {"kod": "RO-029", "ad": "MG90S mikro servo motor", "kategori": "Robotik", "stok": 6, "aciklama": ""},
    {"kod": "RO-002", "ad": "STM32 ST-LINK/V2", "kategori": "Robotik", "stok": 3, "aciklama": ""},
    {"kod": "TÖ-004", "ad": "Röle kartı", "kategori": "Robotik", "stok": 5, "aciklama": ""},
    {"kod": "TÖ-012", "ad": "Joystick kartı", "kategori": "Robotik", "stok": 4, "aciklama": ""},
    {"kod": "TÖ-013", "ad": "4×4 membran tuş takımı", "kategori": "Robotik", "stok": 4, "aciklama": ""},
    {"kod": "TÖ-014", "ad": "Motor sürücü kartı", "kategori": "Robotik", "stok": 6, "aciklama": ""},
    {"kod": "TÖ-021", "ad": "Bluetooth seri haberleşme modülü", "kategori": "Robotik", "stok": 5, "aciklama": ""},
    {"kod": "TÖ-023", "ad": "Step motor", "kategori": "Robotik", "stok": 4, "aciklama": ""},
    {"kod": "TÖ-024", "ad": "NFC RFID modülü", "kategori": "Robotik", "stok": 3, "aciklama": ""},
    {"kod": "TÖ-025", "ad": "Mobil robot gövdesi", "kategori": "Robotik", "stok": 2, "aciklama": ""},
    {"kod": "TÖ-027", "ad": "6 V 250 RPM DC motor", "kategori": "Robotik", "stok": 8, "aciklama": ""},
    {"kod": "TÖ-028", "ad": "Step motor sürücü kartı", "kategori": "Robotik", "stok": 4, "aciklama": ""},
    {"kod": "EE-003", "ad": "Duracell AAA ince kalem pil", "kategori": "Elektronik", "stok": 12, "aciklama": ""},
    {"kod": "EE-004", "ad": "Duracell 9 V pil", "kategori": "Elektronik", "stok": 6, "aciklama": ""},
    {"kod": "EE-006", "ad": "TÜBİTAK X025 potansiyometre", "kategori": "Elektronik", "stok": 5, "aciklama": ""},
    {"kod": "EE-011", "ad": "Seramik kondansatör paketi", "kategori": "Elektronik", "stok": 6, "aciklama": ""},
    {"kod": "EE-012", "ad": "Elektrolitik kondansatör paketi", "kategori": "Elektronik", "stok": 5, "aciklama": ""},
    {"kod": "EE-013", "ad": "Diyot paketi", "kategori": "Elektronik", "stok": 7, "aciklama": ""},
    {"kod": "EE-014", "ad": "Direnç paketi", "kategori": "Elektronik", "stok": 10, "aciklama": ""},
    {"kod": "EE-015", "ad": "LED paketi", "kategori": "Elektronik", "stok": 8, "aciklama": ""},
    {"kod": "EE-018", "ad": "Krokodil bağlantı kablosu", "kategori": "Elektronik", "stok": 6, "aciklama": ""},
    {"kod": "EE-020", "ad": "Mini breadboard", "kategori": "Elektronik", "stok": 10, "aciklama": ""},
    {"kod": "EE-022", "ad": "Büyük breadboard", "kategori": "Elektronik", "stok": 5, "aciklama": ""},
    {"kod": "EE-028", "ad": "HDMI kablo", "kategori": "Elektronik", "stok": 4, "aciklama": ""},
    {"kod": "RO-006", "ad": "NTC termistör", "kategori": "Sensör", "stok": 6, "aciklama": ""},
    {"kod": "RO-008", "ad": "PIR hareket sensörü", "kategori": "Sensör", "stok": 4, "aciklama": ""},
    {"kod": "RO-009", "ad": "MPU-6050 ivmeölçer ve jiroskop", "kategori": "Sensör", "stok": 6, "aciklama": ""},
    {"kod": "RO-022", "ad": "HC-SR04 ultrasonik mesafe sensörü", "kategori": "Sensör", "stok": 8, "aciklama": ""},
    {"kod": "RO-024", "ad": "LDR ışığa duyarlı direnç", "kategori": "Sensör", "stok": 8, "aciklama": ""},
    {"kod": "TÖ-002", "ad": "Yağmur sensörü", "kategori": "Sensör", "stok": 4, "aciklama": ""},
    {"kod": "TÖ-003", "ad": "Sıcaklık ve nem sensörü", "kategori": "Sensör", "stok": 5, "aciklama": ""},
    {"kod": "TÖ-019", "ad": "Çizgi izleyen sensör seti", "kategori": "Sensör", "stok": 4, "aciklama": ""},
    {"kod": "EN-005", "ad": "Fluke multimetre", "kategori": "Ölçüm", "stok": 2, "aciklama": ""},
    {"kod": "EN-007", "ad": "Testo devir ölçer", "kategori": "Ölçüm", "stok": 2, "aciklama": ""},
    {"kod": "EN-010", "ad": "UNI-T açı ölçer", "kategori": "Ölçüm", "stok": 3, "aciklama": ""},
    {"kod": "EN-011", "ad": "Loyka mikrometre", "kategori": "Ölçüm", "stok": 3, "aciklama": ""},
    {"kod": "EN-015", "ad": "UNI-T ışık ölçer", "kategori": "Ölçüm", "stok": 2, "aciklama": ""},
    {"kod": "EN-016", "ad": "UNI-T anemometre", "kategori": "Ölçüm", "stok": 2, "aciklama": ""},
    {"kod": "EN-017", "ad": "UNI-T ses seviyesi ölçer", "kategori": "Ölçüm", "stok": 2, "aciklama": ""},
    {"kod": "EN-018", "ad": "Extech sıcaklık ve nem ölçer", "kategori": "Ölçüm", "stok": 2, "aciklama": ""},
    {"kod": "AE-003", "ad": "İzeltaş tepe keski", "kategori": "El aleti", "stok": 3, "aciklama": ""},
    {"kod": "AE-004", "ad": "İzeltaş pense", "kategori": "El aleti", "stok": 5, "aciklama": ""},
    {"kod": "AE-005", "ad": "İzeltaş PH2 yıldız tornavida", "kategori": "El aleti", "stok": 6, "aciklama": ""},
    {"kod": "AE-008", "ad": "İzeltaş düz tornavida", "kategori": "El aleti", "stok": 6, "aciklama": ""},
    {"kod": "AE-011", "ad": "Sonax kablo soyma ve sıkma pensesi", "kategori": "El aleti", "stok": 4, "aciklama": ""},
    {"kod": "AE-012", "ad": "YTH-TC01 yüksük sıkma pensesi", "kategori": "El aleti", "stok": 3, "aciklama": ""},
    {"kod": "WS-001", "ad": "Lazerli su terazisi", "kategori": "El aleti", "stok": 2, "aciklama": ""},
    {"kod": "WS-002", "ad": "Yarım yuvarlak eğe", "kategori": "El aleti", "stok": 4, "aciklama": ""},
    {"kod": "3D-001", "ad": "Bambu Lab sertleştirilmiş çelik nozul", "kategori": "3D baskı", "stok": 4, "aciklama": ""},
    {"kod": "3D-002", "ad": "Tabla yapıştırıcı spreyi", "kategori": "3D baskı", "stok": 3, "aciklama": ""},
    {"kod": "3D-003", "ad": "3D yazıcı bakım seti", "kategori": "3D baskı", "stok": 2, "aciklama": ""},
    {"kod": "3D-005", "ad": "Bambu Lab yedek tabla", "kategori": "3D baskı", "stok": 2, "aciklama": ""},
    {"kod": "BS-001", "ad": "Porima Hyper PLA+ gri filament", "kategori": "3D baskı", "stok": 4, "aciklama": ""},
    {"kod": "BS-002", "ad": "Porima TPU Flex 98A beyaz filament", "kategori": "3D baskı", "stok": 3, "aciklama": ""},
    {"kod": "BS-003", "ad": "Beta PETG+ şeffaf filament", "kategori": "3D baskı", "stok": 2, "aciklama": ""},
    {"kod": "BS-005", "ad": "Beta PLA siyah filament", "kategori": "3D baskı", "stok": 4, "aciklama": ""},
    {"kod": "LH-001", "ad": "Büyüteçli havya standı", "kategori": "Lehim", "stok": 3, "aciklama": ""},
    {"kod": "LH-002", "ad": "Aixun T420D çift kanallı lehim istasyonu", "kategori": "Lehim", "stok": 2, "aciklama": ""},
    {"kod": "LH-004", "ad": "Proskit antistatik lehim sökme pompası", "kategori": "Lehim", "stok": 4, "aciklama": ""},
    {"kod": "LH-006", "ad": "Soldex 0,50 mm lehim teli", "kategori": "Lehim", "stok": 5, "aciklama": ""},
    {"kod": "LH-010", "ad": "Delikli bakır plaket", "kategori": "Lehim", "stok": 8, "aciklama": ""},
    {"kod": "LH-012", "ad": "Devre kartı tutucu", "kategori": "Lehim", "stok": 4, "aciklama": ""},
    {"kod": "LH-014", "ad": "Class lehim sökme teli", "kategori": "Lehim", "stok": 6, "aciklama": ""},
    {"kod": "LH-017", "ad": "Quick 861DE sıcak hava istasyonu", "kategori": "Lehim", "stok": 2, "aciklama": ""},
    {"kod": "SM-002", "ad": "3M bez bant", "kategori": "Sarf malzeme", "stok": 8, "aciklama": ""},
    {"kod": "SM-003", "ad": "İnce maskeleme bandı", "kategori": "Sarf malzeme", "stok": 6, "aciklama": ""},
    {"kod": "SM-005", "ad": "Akfix hızlı yapıştırıcı", "kategori": "Sarf malzeme", "stok": 4, "aciklama": ""},
    {"kod": "SM-006", "ad": "Brons beyaz tutkal", "kategori": "Sarf malzeme", "stok": 5, "aciklama": ""},
    {"kod": "SM-008", "ad": "Vege koli bandı", "kategori": "Sarf malzeme", "stok": 6, "aciklama": ""},
    {"kod": "SM-013", "ad": "Temflex izolasyon bandı", "kategori": "Sarf malzeme", "stok": 8, "aciklama": ""},
    {"kod": "H-001", "ad": "M2 vida, somun ve pul seti", "kategori": "Hırdavat", "stok": 3, "aciklama": ""},
    {"kod": "H-002", "ad": "M3 paslanmaz vida, somun ve pul seti", "kategori": "Hırdavat", "stok": 3, "aciklama": ""},
    {"kod": "H-003", "ad": "M4 vida seti", "kategori": "Hırdavat", "stok": 2, "aciklama": ""},
    {"kod": "H-005", "ad": "52 parçalı diş tarağı", "kategori": "Hırdavat", "stok": 2, "aciklama": ""},
    {"kod": "H-009", "ad": "Kare zımpara", "kategori": "Hırdavat", "stok": 8, "aciklama": ""},
    {"kod": "H-010", "ad": "Açılı T cetvel", "kategori": "Hırdavat", "stok": 3, "aciklama": ""},
    {"kod": "GV-001", "ad": "Starline nitril eldiven", "kategori": "Güvenlik", "stok": 10, "aciklama": ""},
    {"kod": "GV-003", "ad": "3M 1100 kulak tıkacı", "kategori": "Güvenlik", "stok": 12, "aciklama": ""},
    {"kod": "GV-004", "ad": "3M koruyucu kulaklık", "kategori": "Güvenlik", "stok": 4, "aciklama": ""},
    {"kod": "GV-005", "ad": "Yüz siperi", "kategori": "Güvenlik", "stok": 4, "aciklama": ""},
    {"kod": "GV-007", "ad": "3M koruyucu gözlük", "kategori": "Güvenlik", "stok": 8, "aciklama": ""},
    {"kod": "TN-002", "ad": "Allen anahtar seti", "kategori": "Talaşlı imalat", "stok": 4, "aciklama": ""},
    {"kod": "TN-008", "ad": "Torna aynası anahtarı", "kategori": "Talaşlı imalat", "stok": 2, "aciklama": ""},
    {"kod": "TN-009", "ad": "Sabit punta", "kategori": "Talaşlı imalat", "stok": 2, "aciklama": ""},
    {"kod": "FZ-001", "ad": "Freze bağlama seti", "kategori": "Talaşlı imalat", "stok": 2, "aciklama": ""},
    {"kod": "FZ-012", "ad": "ER20 pens seti", "kategori": "Talaşlı imalat", "stok": 3, "aciklama": ""}
];
const kategoriler = [...new Set([...ornekler, ...ekMalzemeler].map(u => u.kategori))].sort((a,b) => a.localeCompare(b, "tr"));
const bul = secici => document.querySelector(secici);
const rol = sessionStorage.getItem("mta-rol") || "Öğrenci";
const ogrenci = rol === "Öğrenci";
const calisan = rol === "Çalışan";
const sayfa = location.pathname.split("/").pop();
const parametre = new URLSearchParams(location.search);

function oku(anahtar, ilk = []) {
    const veri = localStorage.getItem(anahtar);
    if (veri === null) return ilk;
    const liste = JSON.parse(veri);
    if (!Array.isArray(liste)) throw Error("Kayıt biçimi hatalı");
    return liste;
}

function sakla(anahtar, liste) {
    localStorage.setItem(anahtar, JSON.stringify(liste));
}

function urunleriOku() {
    const kayitlar = oku("mta-urunler", ornekler);
    if (localStorage.getItem("mta-katalog-surum") === "2" && localStorage.getItem("mta-urunler") !== null) return kayitlar;

    // Daha önce düzenlenen ürünleri koru, silinenleri geri getirme.
    const kodlar = new Set(kayitlar.map(u => u.kod.toUpperCase()));
    const adlar = new Set(kayitlar.map(u => aramaMetni(u.ad)));
    const yeni = ekMalzemeler.filter(u => !kodlar.has(u.kod) && !adlar.has(aramaMetni(u.ad)));
    const liste = [...kayitlar, ...yeni];
    sakla("mta-urunler", liste);
    localStorage.setItem("mta-katalog-surum", "2");
    return liste;
}

function dugme(alan, yazi, islem) {
    const tus = document.createElement("button");
    tus.type = "button";
    tus.textContent = yazi;
    tus.onclick = islem;
    alan.appendChild(tus);
    return tus;
}

bul("#rol").textContent = rol + " · Rol seçimi";
if (!calisan) bul('nav a[href="urun-yonetimi.html"]').parentElement.hidden = true;
if (!ogrenci) bul('nav a[href="talep.html"]').parentElement.hidden = true;
if ((!calisan && sayfa === "urun-yonetimi.html") || (!ogrenci && sayfa === "talep.html")) {
    location.replace("giris.html");
}

document.querySelectorAll("[data-rol]").forEach(tus => {
    tus.onclick = () => {
        sessionStorage.setItem("mta-rol", tus.dataset.rol);
        location.href = {"Öğrenci":"katalog.html", "Koordinatör":"talepler.html", "Çalışan":"urun-yonetimi.html"}[tus.dataset.rol];
    };
});

function temaUygula(koyu) {
    document.body.classList.toggle("karanlik", koyu);
    bul("#tema").textContent = koyu ? "Açık tema" : "Koyu tema";
}
temaUygula(localStorage.getItem("mta-tema") === "koyu");
bul("#tema").onclick = () => {
    const koyu = !document.body.classList.contains("karanlik");
    temaUygula(koyu);
    localStorage.setItem("mta-tema", koyu ? "koyu" : "acik");
};

// Dar ekranda her hücrenin yanında kendi sütun adı görünür.
function satirEkle(tablo, degerler, konum = -1) {
    const satir = tablo.insertRow(konum);
    const basliklar = tablo.closest("table").tHead.rows[0].cells;
    degerler.forEach((deger, i) => {
        const hucre = satir.insertCell();
        hucre.dataset.baslik = basliklar[i].textContent;
        hucre.textContent = deger;
    });
    return satir.cells;
}

function aramaMetni(metin) {
    return metin.toLocaleLowerCase("tr").replaceAll("ı", "i")
        .normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();
}

window.addEventListener("pageshow", olay => {
    if (olay.persisted) location.reload();
});

function kategoriKodu(ad) {
    return aramaMetni(ad).replaceAll(" ", "-");
}

if (bul("#kategori")) {
    for (const ad of kategoriler) bul("#kategori").add(new Option(ad, ad));
}

function eslesiyor(urun, sorgu) {
    const metin = aramaMetni([urun.ad, urun.kod, urun.kategori].join(" "));
    return aramaMetni(sorgu).split(/\s+/).every(parca => metin.includes(parca));
}
