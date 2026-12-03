const duyuru = document.querySelector("#duyuru");
duyuru.textContent = "Katalog atölyenin malzeme listesinden hazırlanmıştır.";
duyuru.classList.add("vurgu");

let elektronik = 2;
let elAleti = 2;
let olcum = 2;
let toplam = elektronik + elAleti + olcum;

const malzemeSayisi = document.querySelector("#malzeme-sayisi");
malzemeSayisi.textContent = "Katalogda " + toplam + " çeşit örnek malzeme bulunmaktadır.";

const duyuruDugmesi = document.querySelector("#duyuru-dugmesi");

duyuruDugmesi.addEventListener("click", function () {
    duyuru.textContent = "Talep hazırlarken malzeme adını, adedi ve kullanım amacını belirt.";
});
