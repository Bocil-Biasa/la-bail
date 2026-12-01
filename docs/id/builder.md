<!--
La-Bail (LecyMD fork)
Customized & maintained by Nixzzy / Bocil-Biasa.
Forked from WhiskeySockets/Baileys. Maintained by Nixzzy / Bocil-Biasa.
-->
# MessageBuilder

MessageBuilder sudah termasuk di dalam paket. Fungsinya membangun tipe pesan interaktif WhatsApp tanpa kamu merakit protobuf-nya sendiri.

```js
import {
  Button,
  ButtonV2,
  Carousel,
  AIRich,
  Toolkit,
  MessageBuilder,
  MB,
  MESSAGE_BUILDER_VERSION
} from '@nixzzy/la-bail'
```

Kelas-kelasnya juga bisa diakses lewat namespace `MessageBuilder` atau alias pendeknya `MB`:

```js
const button = new MessageBuilder.Button(sock)
const carousel = new MB.Carousel(sock)
```

Semua builder menerima socket di constructor dan diakhiri `.send(jid)`. Pakai `.build(jid)` kalau kamu mau objek pesannya saja tanpa mengirim.

## Button

`Button` membangun pesan interaktif native-flow — tipe tombol yang modern.

```js
import { Button } from '@nixzzy/la-bail'

const message = new Button(sock)
  .setTitle('La-Bail Menu')
  .setBody('Pilih salah satu di bawah.')
  .setFooter('@nixzzy/la-bail')
  .addReply('Ping', 'ping')
  .addUrl('Buka Website', 'https://example.com')
  .addCopy('Salin Kode', 'LABAIL2026')

await message.send(jid)
```

`addReply(teks, id)` mengirim balik `id` ke bot kamu saat ditekan — `id` itulah yang kamu cocokkan di `messages.upsert`.

### Dengan header media

```js
const message = new Button(sock)
  .setImage('https://example.com/la-bail.jpg')
  .setTitle('La-Bail')
  .setBody('Pesan interaktif dengan header gambar.')
  .setFooter('Powered by La-Bail')
  .addReply('Menu', 'menu')
  .addUrl('Website', 'https://example.com')

await message.send(jid)
```

### Jenis tombol

```js
.addReply(displayText, id)
.addUrl(displayText, url)
.addCopy(displayText, copyCode)
.addCall(displayText, id)
.addReminder(displayText, id)
.addCancelReminder(displayText, id)
.addAddress(displayText, id)
.addLocation(options)
.addSelection(title, options)
.addButton(name, params)
```

### Method konten

```js
.setTitle(text)
.setSubtitle(text)
.setBody(text)
.setFooter(text)
.setImage(urlOrBuffer)
.setVideo(urlOrBuffer)
.setDocument(urlOrBuffer)
.setMedia(object)
.setContextInfo(object)
.addPayload(object)
.clearButtons()
.setParams(object)
.build(jid)
.send(jid)
```

## List

List pilihan tunggal adalah `Button` dengan `addSelection`, lalu section dan row:

```js
const list = new Button(sock)
  .setTitle('La-Bail Menu')
  .setBody('Pilih satu menu.')
  .setFooter('La-Bail')
  .addSelection('Buka Menu')
  .makeSection('Menu Utama')
  .makeRow('', 'Profil', 'Buka menu profil', 'profile')
  .makeRow('', 'Pengaturan', 'Buka menu pengaturan', 'settings')
  .makeSection('Lainnya')
  .makeRow('', 'Tentang', 'Tentang bot ini', 'about')

await list.send(jid)
```

`makeRow(header, judul, deskripsi, id)` — argumen terakhir adalah id yang dikirim balik ke kamu, sama seperti `addReply`.

Row menempel ke section yang dideklarasikan di atasnya, jadi panggil `makeSection` sebelum row yang menjadi isinya.

## ButtonV2

`ButtonV2` adalah builder interaktif modern yang dipakai fork ini. Mendukung quick reply, URL, call, copy button, single-select list, header kupon/promo, price tag, location header, dan media header langsung. Export `Button` lama tetap menjadi alias ke `ButtonV2` agar kompatibel (`ButtonLegacy` adalah implementasi native-flow lama).

```js
import { ButtonV2 } from '@nixzzy/la-bail'

const message = new ButtonV2(sock)
  .setTitle('La-Bail')
  .setSubtitle('WhatsApp Bot')
  .setBody('Pilih tindakan.')
  .setFooter('La-Bail')
  .setThumbnail('https://example.com/la-bail.jpg')
  .addButton('Menu', 'menu')
  .addButton('Ping', 'ping')
  .addReply('Tentang', 'about')
  .addUrl('Website', 'https://example.com')

await message.send(jid)
```

API tambahan (ekstensi fork pada `ButtonV2`; semuanya chainable):

| Method | Fungsi |
|---|---|
| `setPriceTag(amount, currency)` | header product dengan price tag (harga ditampilkan di WhatsApp) |
| `setCoupon(code)` / `setCode(code)` | header kupon `copy_code`; `limited_time_offer` pada `messageParamsJson` dibuat otomatis jika tidak ada `setMessageParamsJson` eksplisit |
| `setProduct({ title, description, price, currency, retailerId, code, businessOwnerJid, image })` | product header terstruktur |
| `setLocation({ name, address, degreesLatitude, degreesLongitude, jpegThumbnail })` | header kartu lokasi |
| `setMessageParamsJson(json)` | payload nativeFlow `messageParamsJson` eksplisit |
| `setRawThumbnail(base64)` / `setThumbnail(path)` | raw/remote thumbnail untuk header |

Catatan:
- Jika ada tombol `single_select`, header product/kupon dinonaktifkan agar list render rapi.
- `setCode`/`setCoupon` **tidak** memaksa harga; keduanya mengatur teks `limited_time_offer` dan `copy_code` otomatis.
- Gunakan `setMessageParamsJson({ ... })` untuk params custom penuh (menggantikan JSON kupon otomatis).
- `Button` lama tetap alias ke `ButtonV2` agar plugin/back-compat tidak rusak.

## Carousel

Carousel adalah beberapa kartu yang bisa digeser. Bangun tiap kartu dengan `Button.toCard()`, lalu serahkan ke `Carousel`.

```js
import { Button, Carousel } from '@nixzzy/la-bail'

const card1 = await new Button(sock)
  .setImage('https://example.com/card1.jpg')
  .setBody('Kartu pertama')
  .addReply('Pilih', 'card_1')
  .toCard()

const card2 = await new Button(sock)
  .setImage('https://example.com/card2.jpg')
  .setBody('Kartu kedua')
  .addUrl('Buka', 'https://example.com')
  .toCard()

const carousel = new Carousel(sock)
  .setBody('Pilih salah satu kartu di bawah.')
  .setFooter('La-Bail Carousel')
  .addCard([card1, card2])

await carousel.send(jid)
```

`toCard()` bersifat async karena mengunggah medianya — jangan lupa `await`.

> [!IMPORTANT]
> Setiap kartu carousel butuh gambar atau video di header-nya. Kartu tanpa media tidak akan tampil.

## AIRich

`AIRich` membangun respons kaya dengan blok konten campuran — teks, kode, tabel — dalam satu pesan.

```js
import { AIRich } from '@nixzzy/la-bail'

const rich = new AIRich(sock)
  .setTitle('La-Bail AI')
  .setFooter('Dibuat dengan AIRich')
  .addText('Halo! Ini respons kaya.')
  .addCode('javascript', `console.log('Hello La-Bail')`)

await rich.send(jid)
```

Blok tampil sesuai urutan kamu menambahkannya, jadi urutan pemanggilan itulah tata letaknya.

## Memilih yang mana

| Pakai | Kapan |
|---|---|
| `Button` | tombol interaktif modern, URL, copy, call, list |
| `ButtonV2` | tombol balasan biasa, tidak lebih |
| `Carousel` | beberapa kartu media dalam satu pesan yang bisa digeser |
| `AIRich` | campuran blok teks, kode, dan tabel |

## Perbedaan tampilan

Pesan interaktif bergantung pada versi dan platform WhatsApp penerima. Tombol yang tampil di Android bisa jatuh jadi teks polos di klien desktop lama. Uji di platform yang benar-benar kamu dukung, dan pastikan pesannya tetap terbaca kalau bagian interaktifnya gagal tampil.
