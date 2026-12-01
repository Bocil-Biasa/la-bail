<!--
La-Bail (LecyMD fork)
Customized & maintained by Nixzzy / Bocil-Biasa.
Forked from WhiskeySockets/Baileys. Maintained by Nixzzy / Bocil-Biasa.
-->
# MessageBuilder

MessageBuilder is included in the package. It builds WhatsApp's interactive message types without you assembling the protobuf by hand.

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

The classes are also reachable through the `MessageBuilder` namespace or its short alias `MB`:

```js
const button = new MessageBuilder.Button(sock)
const carousel = new MB.Carousel(sock)
```

Every builder takes the socket in its constructor and ends with `.send(jid)`. Use `.build(jid)` instead when you want the message object without sending it.

## Button

`Button` builds native-flow interactive messages — the modern button type.

```js
import { Button } from '@nixzzy/la-bail'

const message = new Button(sock)
  .setTitle('La-Bail Menu')
  .setBody('Choose an option below.')
  .setFooter('@nixzzy/la-bail')
  .addReply('Ping', 'ping')
  .addUrl('Open Website', 'https://example.com')
  .addCopy('Copy Code', 'LABAIL2026')

await message.send(jid)
```

`addReply(text, id)` sends `id` back to your bot when tapped — that `id` is what you match on in `messages.upsert`.

### With a media header

```js
const message = new Button(sock)
  .setImage('https://example.com/la-bail.jpg')
  .setTitle('La-Bail')
  .setBody('Interactive message with image header.')
  .setFooter('Powered by La-Bail')
  .addReply('Menu', 'menu')
  .addUrl('Website', 'https://example.com')

await message.send(jid)
```

### Button types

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

### Content methods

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

## Lists

A single-select list is a `Button` with `addSelection`, then sections and rows:

```js
const list = new Button(sock)
  .setTitle('La-Bail Menu')
  .setBody('Select one menu.')
  .setFooter('La-Bail')
  .addSelection('Open Menu')
  .makeSection('Main Menu')
  .makeRow('', 'Profile', 'Open profile menu', 'profile')
  .makeRow('', 'Settings', 'Open settings menu', 'settings')
  .makeSection('Other')
  .makeRow('', 'About', 'About this bot', 'about')

await list.send(jid)
```

`makeRow(header, title, description, id)` — the last argument is the id delivered back to you, the same as `addReply`.

Rows attach to the section declared above them, so call `makeSection` before the rows that belong to it.

## ButtonV2

`ButtonV2` is the modern interactive builder used by this fork. It supports quick replies, URLs, calls, copy buttons, single-select lists, coupon/promo headers, price tags, location headers, and direct media headers. The legacy `Button` export remains as an alias to `ButtonV2` for compatibility (`ButtonLegacy` is the old native-flow implementation).

```js
import { ButtonV2 } from '@nixzzy/la-bail'

const message = new ButtonV2(sock)
  .setTitle('La-Bail')
  .setSubtitle('WhatsApp Bot')
  .setBody('Choose an action.')
  .setFooter('La-Bail')
  .setThumbnail('https://example.com/la-bail.jpg')
  .addButton('Menu', 'menu')
  .addButton('Ping', 'ping')
  .addReply('About', 'about')
  .addUrl('Website', 'https://example.com')

await message.send(jid)
```

Extended API (fork extensions on `ButtonV2`; all chainable):

| Method | What it does |
|---|---|
| `setPriceTag(amount, currency)` | product header with a price tag (price shown in WhatsApp) |
| `setCoupon(code)` / `setCode(code)` | coupon header carrying `copy_code`; `limited_time_offer` messageParamsJson is emitted automatically when no explicit `setMessageParamsJson` is provided |
| `setProduct({ title, description, price, currency, retailerId, code, businessOwnerJid, image })` | structured product header with price/coupon info |
| `setLocation({ name, address, degreesLatitude, degreesLongitude, jpegThumbnail })` | location header card |
| `setMessageParamsJson(json)` | explicit nativeFlow `messageParamsJson` payload |
| `setRawThumbnail(base64)` / `setThumbnail(path)` | raw or remote thumbnail for headers |

Notes:
- When a `single_select` list is present, the product/coupon header is suppressed so the list renders cleanly.
- `setCode`/`setCoupon` do **not** force a price; they set `limited_time_offer` text and `copy_code` automatically.
- Use `setMessageParamsJson({ ... })` to pass fully custom params (overrides any automatic coupon JSON).
- `list_omp_skills`/`read_omp_skill` in the MCP server are unaffected; these are WhatsApp message headers.

## Carousel

A carousel is several cards you can swipe. Build each card with `Button.toCard()`, then hand them to `Carousel`.

```js
import { Button, Carousel } from '@nixzzy/la-bail'

const card1 = await new Button(sock)
  .setImage('https://example.com/card1.jpg')
  .setBody('First card')
  .addReply('Select', 'card_1')
  .toCard()

const card2 = await new Button(sock)
  .setImage('https://example.com/card2.jpg')
  .setBody('Second card')
  .addUrl('Open', 'https://example.com')
  .toCard()

const carousel = new Carousel(sock)
  .setBody('Choose one of the cards below.')
  .setFooter('La-Bail Carousel')
  .addCard([card1, card2])

await carousel.send(jid)
```

`toCard()` is async because it uploads the media — remember the `await`.

> [!IMPORTANT]
> Every carousel card needs an image or video in its header. A card without media will not render.

## AIRich

`AIRich` builds rich responses with mixed content blocks — text, code, tables — in one message.

```js
import { AIRich } from '@nixzzy/la-bail'

const rich = new AIRich(sock)
  .setTitle('La-Bail AI')
  .setFooter('Generated with AIRich')
  .addText('Hello! This is a rich response.')
  .addCode('javascript', `console.log('Hello La-Bail')`)

await rich.send(jid)
```

Blocks render in the order you add them, so the call order is the layout.

## Choosing one

| Use | When |
|---|---|
| `Button` | modern interactive buttons, URLs, copy, calls, lists |
| `ButtonV2` | plain reply buttons, nothing more |
| `Carousel` | several media cards in one swipeable message |
| `AIRich` | mixed blocks of text, code and tables |

## Rendering differences

Interactive messages depend on the recipient's WhatsApp version and platform. A button that renders on Android may fall back to plain text on an older desktop client. Test on the platforms you actually support, and keep the message readable if the interactive part does not render.
