const duyuru = document.querySelector("#duyuru");
duyuru.textContent = "Malzeme kataloğundaki bilgiler örnektir.";
duyuru.classList.add("vurgu");

let elektronik = 2;
let elAleti = 2;
let olcum = 2;
let toplam = elektronik + elAleti + olcum;

const malzemeSayisi = document.querySelector("#malzeme-sayisi");
malzemeSayisi.textContent = "Katalogda " + toplam + " çeşit örnek malzeme bulunmaktadır.";
