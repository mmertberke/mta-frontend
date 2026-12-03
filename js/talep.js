let adet = 1;
const stok = 8;
const ekran = document.querySelector("#sayi");
const artir = document.querySelector("#artir");
const azalt = document.querySelector("#azalt");
const sifirla = document.querySelector("#sifirla");
const mesaj = document.querySelector("#adet-mesaji");

artir.addEventListener("click", function () {
    if (adet < stok) {
        adet = adet + 1;
        ekran.textContent = adet;
        mesaj.textContent = "Seçilen: " + adet + " adet TÜBİTAK X0524 jumper kablo seti.";
    } else {
        mesaj.textContent = "Örnek stok 8 adet. Daha fazla seçilemez.";
    }
});

azalt.addEventListener("click", function () {
    if (adet > 1) {
        adet = adet - 1;
        ekran.textContent = adet;
        mesaj.textContent = "Seçilen: " + adet + " adet TÜBİTAK X0524 jumper kablo seti.";
    } else {
        mesaj.textContent = "En az 1 adet seçilmelidir.";
    }
});

sifirla.addEventListener("click", function () {
    adet = 1;
    ekran.textContent = adet;
    mesaj.textContent = "Seçilen: 1 adet TÜBİTAK X0524 jumper kablo seti.";
});
