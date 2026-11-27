# Parker 101 Watches website

Three pages, no build step, no dependencies:

- `index.html` — About us (boilerplate copy, photo of the GMT)
- `showcase.html` — six watches with real photos and an enlarge view
- `contact.html` — contact form that emails you

## 1. Make the contact form email you (5 minutes)

The form uses Web3Forms, a free service that forwards each submission to an inbox.

1. Go to https://web3forms.com and enter the email address that should receive messages.
2. They email you an access key.
3. Open `contact.html`, find `PASTE-YOUR-WEB3FORMS-ACCESS-KEY-HERE` and replace it with your key.
4. Put the site online (step 2 below), fill in the form once, and check the inbox.

Until the key is added, the form shows "This form is not connected to email yet."
The key is safe to leave in the page. It can only send mail to the address you registered.
Spam is limited by a hidden honeypot field; Web3Forms also filters on their side.

## 2. Put it online

Upload the whole folder to any static host. The easiest are Netlify Drop (drag the folder onto app.netlify.com/drop),
Cloudflare Pages or GitHub Pages. Open `index.html` from your computer to preview the design,
but test the form from the live site.

## 3. Replace the sample content

Still to fill in or confirm:

- About us copy in `index.html` (marked with a BOILERPLATE comment)
- Contact email, phone and address in `contact.html` (marked PLACEHOLDERS)
- Watch descriptions and specs in `showcase.html`. These were written from what is visible in the photos
  (dial text, bezel, bracelet). Add case size, movement and crystal, and check the water resistance figures.
- Prices: each watch currently says "Price on request". Edit the `price` line in `showcase.html`.
- Colours and fonts: the variables at the top of `assets/css/site.css`

### Photos

All pictures are in `assets/img/`. For each watch there are two sizes: `name.jpg` (1000 px wide, shown large)
and `name-t.jpg` (320 px wide, the thumbnail). Dial circles on the About page are `dial-<watch>.jpg`.
Keep pictures at a 4:5 (portrait) shape so they line up. To change a picture, save the new file under the same
name, or edit the `src` and `data-src` in `showcase.html`. To add a watch, copy one whole
`<section class="product">` block, edit it, and add a dial circle for it at the top of the page.

Fonts (Jost and Newsreader) are bundled in `assets/fonts` under the SIL Open Font License.
