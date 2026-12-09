# PLAYNEX

Tarayıcıdan oynanan 2D ve 3D oyunları tek hesap, profil, skor ve sıralama altyapısında birleştiren oyun platformu. Ürün planı `PLAN.md` dosyasında.

![Keşfet sayfası](docs/images/home.png)

## Ekranlar

| Oyun kataloğu                                                           | Oyun sayfası                                               |
| ----------------------------------------------------------------------- | ---------------------------------------------------------- |
| ![Tür, mod ve boyut filtreleriyle oyun kataloğu](docs/images/games.png) | ![Tokmak Telaşı oyun sayfası](docs/images/game-detail.png) |

### Oyunlar

Oyunlar ortak bir oynatıcı kabuğunda açılır: skor, rekor, süre, duraklatma ve tam ekran her oyunda aynı yerde durur.

| Siper — 3D takım nişancı oyunu, bot ya da çevrim içi maç | Siper — maç kurulumu                                                                      |
| -------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| ![Siper maç içi görünüm](docs/images/siper-match.png)    | ![Siper lobisi: mod, harita, bot zorluğu ve takım büyüklüğü](docs/images/siper-lobby.png) |

| Neon Kart Racing — 3D yarış                                          | Chess Arena — bilgisayara karşı süreli satranç           | Tokmak Telaşı — refleks oyunu                                   |
| -------------------------------------------------------------------- | -------------------------------------------------------- | --------------------------------------------------------------- |
| ![Neon Kart Racing başlangıç](docs/images/play-neon-kart-racing.png) | ![Chess Arena tahtası](docs/images/play-chess-arena.png) | ![Tokmak Telaşı oyun alanı](docs/images/play-tokmak-telasi.png) |

Katalogda şu an 12 oyun var: Snake Rush, 2048 Fusion, Memory Flip, Tuğla Tuğla, Connect Four, Air Hockey, Chess Arena, Drawing Party, Trivia Battle, Tokmak Telaşı (2D, Phaser) ile Neon Kart Racing ve Siper (3D, Babylon.js).

### Mobil

Arayüz 375 px'ten itibaren tek sütuna iner; gezinme alt çubuğa geçer.

| Keşfet                                                                           | Katalog                                                                          | Oyun sayfası                                                                                     |
| -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| <img src="docs/images/mobile-home.png" alt="Mobilde keşfet sayfası" width="260"> | <img src="docs/images/mobile-games.png" alt="Mobilde oyun kataloğu" width="260"> | <img src="docs/images/mobile-game-detail.png" alt="Mobilde Snake Rush oyun sayfası" width="260"> |

## Gereksinimler

Host makinede yalnızca Docker (Compose v2 ile) ve Git gerekir. Node, pnpm, Rust ve veritabanları container içinde çalışır.

`Makefile` hedefleri GNU Make ister. Windows'ta Make yoksa `winget install ezwinports.make` ile kurulabilir ya da her hedefin karşılığı olan `docker compose` komutu doğrudan çalıştırılır.

## Çalıştırma

```bash
make bootstrap   # ilk kurulum: imajlar, pnpm install, Cargo lockfile
make up          # tüm servisleri kaldırır ve durumlarını listeler
make logs        # S=web gibi bir servis adıyla daraltılabilir
make down
```

İlk `make up` sırasında Rust servisleri derlenir; `api`, `mailer` ve `realtime` birkaç dakika sonra `healthy` olur.

| Servis                           | Adres                                         |
| -------------------------------- | --------------------------------------------- |
| Web (Next.js)                    | http://localhost:4310                         |
| Storybook                        | http://localhost:6006                         |
| API healthcheck                  | http://localhost:8080/health                  |
| Realtime healthcheck             | http://localhost:8081/health                  |
| PostgreSQL                       | localhost:5432                                |
| Valkey                           | localhost:6379                                |
| Object storage (S3 API / konsol) | http://localhost:9000 / http://localhost:9001 |
| Mailpit                          | http://localhost:8025                         |

Kayıt olurken gönderilen doğrulama kodları geliştirmede Mailpit'e düşer (http://localhost:8025).

Geliştirme ortam değişkenleri `infrastructure/development.env` dosyasında belgelenir; `make up` eksikse kökteki `.env` dosyasını oradan kopyalar. Dosya bilerek kökte değil: Coolify kökteki `.env.example` değerlerini üretim değişkeni olarak içeri alıyor.

## Günlük komutlar

```bash
make lint          # ESLint (tüm workspace)
make typecheck     # tsc
make check-rust    # cargo fmt --check, clippy, check
make fmt           # Prettier + cargo fmt
make tokens        # design-tokens CSS'ini yeniden üretir
make brand         # marka işaretinden favicon, uygulama ikonu ve e-posta logosunu üretir
make screenshots   # Playwright container'ı ile docs/design/screenshots/ altına ekran görüntüleri
make migrate       # sqlx migration'ları (infrastructure/migrations)
make sh-web        # web container'ında kabuk
make sh-api        # api container'ında kabuk
make nuke          # container'lar ve named volume'lar dahil her şeyi siler
```

`make screenshots` ve e2e testleri (kayıt, şifre sıfırlama ve yönetim akışları dahil) Playwright container'ında çalışır.

Paket eklemek: `docker compose exec web pnpm --filter @playnex/web add <paket>`; lockfile değişikliği commit'e dahil edilir.

## Dosya izleme

Windows ve macOS'ta bind mount dosya olaylarını güvenilir iletmediği için dev sunucular varsayılan olarak polling yapar (`WATCH_POLLING=1`). Linux host'ta veya Docker Desktop "Synchronized file shares" ile `.env` içinde `WATCH_POLLING=0` yapılabilir.

Polling yeni `app/` route klasörlerini fark etmez; yeni bir route dizini eklendiğinde `docker compose restart web` çalıştırın.

## Üretim

Üretim Coolify üzerinde `compose.production.yaml` ile çalışır; dışarıya yalnızca `edge` (Caddy) açılır, web, API, realtime ve PostgreSQL iç ağdadır; internete yalnızca e-posta gönderen `mailer` çıkar. Kurulum ve ortam değişkenleri: `docs/deployment/coolify.md`, gerekçe: `docs/decisions/0011-hesaplar-ve-uretim-agi.md`. İlk yönetici `ADMIN_EMAILS` ile atanır, panel `/admin` adresindedir (ADR 0012).

## Yapı

```text
apps/web               Next.js (App Router), next-intl ile TR + EN
apps/api               Rust / Axum HTTP API
apps/mailer            Rust / Axum doğrulama e-postası servisi (yalnızca iç ağ)
apps/realtime          Rust / Axum WebSocket çalışma zamanı
crates/service         Rust servislerinin ortak süreç kodu
packages/design-tokens Tasarım tokenlarının tek kaynağı; Tailwind teması ve CSS değişkenleri buradan üretilir
packages/ui            Radix üzerine PLAYNEX bileşenleri ve Storybook
packages/shared-types  Web ve bileşenlerin paylaştığı alan tipleri
packages/config        ESLint, Prettier ve tsconfig tabanları
infrastructure/docker  Geliştirme (`*.dev.Dockerfile`) ve üretim Dockerfile'ları
infrastructure/edge    Üretimdeki tek giriş noktasının Caddy ayarı
infrastructure/migrations  PostgreSQL migration'ları (sqlx)
docs/                  Tasarım yönü, karar kayıtları, ekran görüntüleri
```

## Ekip ve görev dağılımı

<table>
<tr>
<td align="center" width="50%">
<a href="https://github.com/emirceliksu"><img src="https://github.com/emirceliksu.png?size=200" width="100" alt="Emir Çeliksu"></a>
<br><b>Emir Çeliksu</b>
<br><sub>Geliştirici</sub>
<br><br>
<a href="https://github.com/emirceliksu/PLAYNEX/commits/main?author=emirceliksu"><img src="https://img.shields.io/github/commit-activity/t/emirceliksu/PLAYNEX?style=for-the-badge&color=2f6feb&label=commit" alt="commit sayısı"></a>
<br><br>
Mimari ve teknoloji seçimi, veritabanı, HTTP API, hesap ve kimlik doğrulama, gerçek zamanlı oyun sunucusu, web arayüzü, tasarım sistemi, 12 oyunun tamamı, atölye ve oyun motoru, test, dağıtım, dokümantasyon
</td>
<td align="center" width="50%">
<a href="https://github.com/Mikail0633"><img src="https://github.com/Mikail0633.png?size=200" width="100" alt="Mikail Turkoglu"></a>
<br><b>Mikail Turkoglu</b>
<br><sub>Fikir ve geri bildirim</sub>
<br><br>
<img src="https://img.shields.io/badge/fikir%20a%C5%9Famas%C4%B1-%C3%B6neri-8b949e?style=for-the-badge" alt="fikir aşaması">
<br><br>
Platform fikrinin ortaya atılması, sitede yer alması istenen oyun ve bölüm önerileri
</td>
</tr>
</table>

### Kod katkısı

Bu bölüm GitHub'dan canlı okunur, elle güncellenmez.

<p>
<a href="https://github.com/emirceliksu/PLAYNEX/graphs/contributors"><img src="https://img.shields.io/github/commit-activity/t/emirceliksu/PLAYNEX?style=flat-square&label=toplam%20commit" alt="toplam commit"></a>
<a href="https://github.com/emirceliksu/PLAYNEX/graphs/contributors"><img src="https://img.shields.io/github/contributors/emirceliksu/PLAYNEX?style=flat-square&label=katk%C4%B1c%C4%B1" alt="katkıcı sayısı"></a>
<a href="https://github.com/emirceliksu/PLAYNEX/commits/main"><img src="https://img.shields.io/github/last-commit/emirceliksu/PLAYNEX/main?style=flat-square&label=son%20commit" alt="son commit"></a>
</p>

<a href="https://github.com/emirceliksu/PLAYNEX/graphs/contributors"><img src="https://contrib.rocks/image?repo=emirceliksu/PLAYNEX" alt="Katkıcılar" height="48"></a>

Kişi bazında dağılım [Insights › Contributors](https://github.com/emirceliksu/PLAYNEX/graphs/contributors) ve [commit geçmişi](https://github.com/emirceliksu/PLAYNEX/commits/main) üzerinden görülür. Bir hesabın depoya ortak olarak eklenmesi onu katkıcı yapmaz; katkıcı listesi yalnızca `main` dalına commit atmış hesapları gösterir.

### İş paketleri

| İş paketi                                  | Sorumlu         |
| ------------------------------------------ | --------------- |
| Ürün fikri                                 | Mikail Turkoglu |
| Özellik ve oyun önerileri                  | Mikail Turkoglu |
| Mimari, monorepo yapısı ve karar kayıtları | Emir Çeliksu    |
| Veritabanı tasarımı ve migration'lar       | Emir Çeliksu    |
| HTTP API, hesap ve kimlik doğrulama         | Emir Çeliksu    |
| Gerçek zamanlı oyun sunucusu               | Emir Çeliksu    |
| Web arayüzü, tasarım sistemi ve çeviri     | Emir Çeliksu    |
| Katalogtaki 12 oyun ve oyun SDK'sı          | Emir Çeliksu    |
| Atölye, blok editörü ve WebAssembly motoru | Emir Çeliksu    |
| Test ve uçtan uca senaryolar                | Emir Çeliksu    |
| Dağıtım ve üretim ortamı                   | Emir Çeliksu    |
| Dokümantasyon                               | Emir Çeliksu    |
