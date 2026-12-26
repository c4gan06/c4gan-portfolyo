# C4GAN — 3D portfolyo

Murat Çağan Şahin'in Web Tasarımı dersi final projesi. Yağmurla açılan, şemsiye çatılı küçük bir arabayla gezilen 3D bir portfolyo sitesi.

## Neler var

- **Yağmurlu giriş:** Site yağmurla açılıyor, ekrana bir şemsiye çarpıp camdan aşağı kayıyor, ardından C4GAN başlığı beliriyor. Arkadaki evler Blender'da modellenip render alındı.
- **3D şehir:** Yağmurlu bir gece şehrinde arabayla dolaşılıyor. Halkalara girince bilgi paneli açılıyor:
  - **Atölye:** Hakkımda, eğitim ve zaman çizelgesi
  - **Şemsiye Bulvarı:** Başarılar. Basketbol, Robotex bölge/Türkiye/dünya dereceleri ve dijital müzik dünya birinciliği.
  - **Ölçüm direkleri:** Yetenekler
  - **Telefon kulübesi:** İletişim
- **Otomatik sürüş:** Üstteki sekmelere ya da haritaya tıklayınca araba, sağ şeridi takip ederek oraya kendisi gidiyor.
- **Blender modelleri:** Atölye binası, sokak lambası ve dört farklı ev Blender'da modellendi, gece ışığı Cycles ile dokulara pişirildi.
- **Klasik görünüm:** 3D olmadan, kaydırmalı ve dev tipografili normal bir portfolyo sayfası.
- **Telefonda:** Dokunmatik sürüş tuşları var.

## Nasıl açılır

`index.html` dosyasına çift tıklaman yeterli. Gerekli her şey klasörün içinde, internet gerekmiyor. Sadece yazı tipleri Google Fonts'tan geliyor, internet yoksa yedek yazı tipi kullanılıyor.

## Kontroller

| Tuş | İş |
| --- | --- |
| ↑ ↓ ← → ya da W A S D | Sür |
| Boşluk | Korna |
| R | Başa dön |
| Esc | Paneli kapat |

## Klasör düzeni

```
index.html          sayfanın iskeleti
css/style.css       tasarım
js/intro.js         yağmurlu giriş animasyonu
js/main.js          3D dünya, araba, otomatik sürüş, paneller, klasik görünüm
js/models.js        Blender modelleri (.glb, koda gömülü)
img/sokak.webp      giriş ekranındaki evlerin render'ı
lib/                Three.js r128 ve GLTFLoader (MIT lisansı)
blender/            .blend dosyaları, .glb modeller, pişmiş dokular, render'lar ve modelleri kuran scriptler
```

## Kullanılanlar

- HTML, CSS, JavaScript
- [Three.js](https://threejs.org/) r128, MIT lisanslı (`lib/three-LICENSE.txt`)
- Blender, Cycles ile ışık pişirme (bake)

Esin kaynakları: Bruno Simon, Spencer Gabor, Dion Pieters ve Karina Sirqueira'nın portfolyo siteleri.

İletişim: 260501042@ostimteknik.edu.tr
