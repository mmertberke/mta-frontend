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
    return oku("mta-urunler", ornekler);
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
