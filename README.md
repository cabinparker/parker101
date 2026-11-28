# Parker 101 Watches website

Three pages, no build step, no dependencies:

- `index.html` — About us (boilerplate copy, photo of the GMT)
- `showcase.html` — six watches with real photos and an enlarge view
- `contact.html` — contact form that emails you

## 1. Contact form email (one-time activation)

The form sends every message to **parker101watches@gmail.com** through FormSubmit (formsubmit.co), a free service
that needs no account or key.

1. Put the site online (step 2 below).
2. Fill in the contact form once yourself and press Send.
3. Open the parker101watches@gmail.com inbox. FormSubmit sends an activation email (check Spam). Click the
   activation button in it. This only happens once.
4. Send another test message. It should now arrive as a table with the name, email, phone and message.
   Replying to it replies to the visitor.

To change the receiving address, edit the two places in `contact.html` that contain `formsubmit.co/` (the
`action` and `data-endpoint` attributes) and the address shown on the page, then activate the new address the same way.
Spam is limited by a hidden honeypot field. FormSubmit can also give you a private random address to use in place of
the email in the URL, which hides the email from bots; its activation email explains how.

## 2. Put it online

Upload the whole folder to any static host. The easiest are Netlify Drop (drag the folder onto app.netlify.com/drop),
Cloudflare Pages or GitHub Pages. Open `index.html` from your computer to preview the design,
but test the form from the live site.

## 3. Replace the sample content

Still to fill in or confirm:

- About us copy in `index.html` (marked with a BOILERPLATE comment)
- Phone number and workshop address in `contact.html` (marked PLACEHOLDERS). The email is already set.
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
