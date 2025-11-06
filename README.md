# [210404918] - [ISMAIL WATAD]

## Lab 6: React Native Profil Kartı Uygulaması

Bu proje, [Lab 6: Profil Kartı Uygulaması Geliştirme] ödevi kapsamında oluşturulmuş bir React Native mobil uygulamasıdır.

### Projenin Amacı
Bu projenin amacı, React Native'in temel kavramlarını pekiştirmektir:
* Yeniden kullanılabilir bileşenler oluşturma (`ProfileCard`)
* `StyleSheet` API'si ile stil verme
* `Flexbox` kullanarak elemanları düzenleme
* `ScrollView` ile kaydırılabilir listeler oluşturma
* `TouchableOpacity` ve `Alert` ile temel kullanıcı etkileşimi ekleme

### Proje Yapısı
Proje, laboratuvarda belirtilen standart Expo yapısını takip eder:

ProfileApp/ ├── assets/ # Profil resimlerinin bulunduğu klasör │ ├── ada.png │ └── ... ├── components/ # Yeniden kullanılabilir bileşenler │ └── ProfileCard.js ├── App.js # Ana uygulama bileşeni ├── package.json # Proje bağımlılıkları └── README.md # Bu dosya


### Çalıştırma Talimatları
Uygulamayı çalıştırmak için gerekli talimatlar:

**1. Proje Bağımlılıklarını Yükleyin:**
Proje dizinindeyken, gerekli tüm `npm` paketlerini yükleyin.
```bash
npm install
2. Gerekli Expo Paketini Yükleyin: Proje, react-native-safe-area-context paketini kullanmaktadır.

Bash

npx expo install react-native-safe-area-context
3. Geliştirme Sunucusunu Başlatın: Expo geliştirme sunucusunu başlatmak için:

Bash

npx expo start
4. Cihazınızda Çalıştırın: Terminalde görünen QR kodunu, fiziksel cihazınızdaki Expo Go uygulaması ile taratın. Uygulama otomatik olarak açılacaktır.