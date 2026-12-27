<p align="center">
  <img src="assets/ai-test-banner.svg" alt="AI MODELLERİNİ TEST ETMEK İÇİN YAPILDI" width="100%">
</p>

# AI MODELLERİNİ TEST ETMEK İÇİN YAPILDI

## Deniz Arcade

Deniz için hazırlanmış, sunucu gerektirmeyen küçük bir tarayıcı oyunu koleksiyonu.

## Oyunlar

- **Çaycı:** Çatıdan süt şişesi sapanıyla inen martı ve güvercinleri durdur.
- **Ankara Gecesi:** Kızılay sokaklarında kendin dolaş, barlar apartmanından asansörle en üst kattaki Teras Bar’a çıkıp sahnede gitar çal ve barda takıl; dönüşte Ankaray metrosu ile Maltepe’ye in, eve girip çatıya tırman ve bacak aralarından süt atarak kuşlardan çatıyı koru.
- **Pena Avı:** Düşen gitar penalarını topla, hoparlörlerden kaç.
- **Alevden Kaç:** Hızlanan sahne alevleri ve düşen spot ışıklarından sıyrıl.
- **Bateri Ritmi:** Dört şeritten inen vuruşları `A`, `S`, `D`, `F` ile veya dokunarak yakala.
- **Plak Seçimi:** Sağlam plakları kasaya topla, çatlak plaklara dokunma.
- **Hedef Vur:** Sahnede beliren zilleri sönmeden tıkla veya dokun.

Kaybedildiğinde `deniz1.mp4` – `deniz4.mp4` dosyalarından rastgele biri oynatılır. Arka plan müziği olarak `metallica.mp3` kullanılır ve üst çubuktan açılıp kapatılabilir.

## Dosyalar

- `index.html` — Sayfa iskeleti ve modallar
- `style.css` — Tasarım ve duyarlı yerleşim
- `ankara-sim.js` — Etkileşimli Ankara Gecesi simülasyonu (Kızılay, Barlar Apartmanı, Teras Bar, Ankaray, Maltepe, Çatı)
- `app.js` — Canvas oyun motoru, skor kaydı ve kontroller
- `assets/cayci-cover.jpg` — Çaycı kapak illüstrasyonu
- `deniz1.mp4` … `deniz4.mp4`, `metallica.mp3` — Video ve ses dosyaları

## Çalıştırma

Statik dosyaları herhangi bir yerel sunucuyla açmak yeterli:

```bash
python3 -m http.server 8000
```

Ardından `http://localhost:8000` adresini tarayıcıda açabilirsiniz. GitHub Pages üzerinden de ek kurulum olmadan doğrudan yayınlanır.
