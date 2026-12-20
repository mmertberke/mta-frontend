const talepler = oku("mta-talepler");
bul("#cesit").textContent = urunleriOku().length;
bul("#bekleyen").textContent = talepler.filter(t => t.durum === "Bekliyor").length;
bul("#onay").textContent = talepler.filter(t => t.durum === "Onaylandı").length;
bul("#duyuru-dugmesi").onclick = () => {
    bul("#duyuru").hidden = !bul("#duyuru").hidden;
};
if (!ogrenci) {
    bul("#basla").href = "talepler.html";
    bul("#basla").textContent = "Talepleri incele";
}
