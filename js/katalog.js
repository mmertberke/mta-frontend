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
