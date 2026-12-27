const talepler = oku("mta-talepler");
const malzemeler = urunleriOku();
bul("#cesit").textContent = malzemeler.length;
bul("#bekleyen").textContent = talepler.filter(t => t.durum === "Bekliyor").length;
bul("#onay").textContent = talepler.filter(t => t.durum === "Onaylandı").length;
bul("#duyuru-dugmesi").onclick = () => {
    bul("#duyuru").hidden = !bul("#duyuru").hidden;
};
if (!ogrenci) {
    bul("#basla").href = "talepler.html";
    bul("#basla").textContent = "Talepleri incele";
}


for (const ad of kategoriler) {
    const sayi = malzemeler.filter(u => u.kategori === ad).length;
    if (!sayi) continue;
    const link = document.createElement("a");
    link.href = "katalog.html#" + kategoriKodu(ad);
    link.textContent = ad + " (" + sayi + ")";
    bul("#kategoriler").append(link);
}
