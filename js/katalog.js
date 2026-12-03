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

let favoriSayisi = 0;
let favorilendi = false;
const favoriDugmesi = document.querySelector("#favori");
const favoriYazisi = document.querySelector("#favori-sayisi");

favoriDugmesi.addEventListener("click", function () {
    if (favorilendi === false) {
        favoriSayisi = favoriSayisi + 1;
        favorilendi = true;
        favoriDugmesi.textContent = "Favoriden çıkar";
    } else {
        favoriSayisi = favoriSayisi - 1;
        favorilendi = false;
        favoriDugmesi.textContent = "Favoriye ekle";
    }
    favoriYazisi.textContent = favoriSayisi + " favori malzeme";
});

const elektronikGrubu = document.querySelector("#grup-elektronik");
const elAletiGrubu = document.querySelector("#grup-el-aleti");
const olcumGrubu = document.querySelector("#grup-olcum");
const filtreBilgisi = document.querySelector("#filtre-bilgisi");

document.querySelector("#sec-tumu").addEventListener("click", function () {
    elektronikGrubu.classList.remove("gizli");
    elAletiGrubu.classList.remove("gizli");
    olcumGrubu.classList.remove("gizli");
    filtreBilgisi.textContent = "Tüm kategoriler gösteriliyor.";
});

document.querySelector("#sec-elektronik").addEventListener("click", function () {
    elektronikGrubu.classList.remove("gizli");
    elAletiGrubu.classList.add("gizli");
    olcumGrubu.classList.add("gizli");
    filtreBilgisi.textContent = "Elektronik kategorisi gösteriliyor.";
});

document.querySelector("#sec-el-aleti").addEventListener("click", function () {
    elektronikGrubu.classList.add("gizli");
    elAletiGrubu.classList.remove("gizli");
    olcumGrubu.classList.add("gizli");
    filtreBilgisi.textContent = "El aletleri kategorisi gösteriliyor.";
});

document.querySelector("#sec-olcum").addEventListener("click", function () {
    elektronikGrubu.classList.add("gizli");
    elAletiGrubu.classList.add("gizli");
    olcumGrubu.classList.remove("gizli");
    filtreBilgisi.textContent = "Ölçüm kategorisi gösteriliyor.";
});
