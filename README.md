# Teapresso website

The site at tea-presso.com. Next.js (App Router), React and TypeScript.

## Run it

```bash
npm install
cp .env.example .env.local   # then fill in the Resend key and sender
npm run dev
```

## Pages

Each page is written once, in `app/_views`, and shown in five languages.

| Page | English | Other languages | Written in |
| --- | --- | --- | --- |
| Home | `/` | `/fr`, `/es`, `/ja`, `/zh-hant` | `app/_views/HomeView.tsx` |
| Menu | `/menu` | `/fr/menu` … | `app/_views/MenuView.tsx` |
| Our Locations | `/locations` | `/fr/locations` … | `app/_views/LocationsView.tsx` |
| About Us | `/about` | `/fr/about` … | `app/_views/AboutView.tsx` |
| Contact Us | `/contact` | `/fr/contact` … | `app/_views/ContactView.tsx` |
| Click & Collect | `/click-collect` | `/fr/click-collect` … | `app/_views/ClickCollectView.tsx` |
| Franchising | `/franchising` | `/fr/franchising` … | `app/_views/FranchisingView.tsx` |
| Privacy Policy | `/privacy` | English only | `app/privacy/page.tsx` |

The files under `app/menu`, `app/about` and so on are the English addresses; the files under `app/[lang]` are the same pages in the other languages. Both only say which view to show.

Shared parts are in `app/_components`: the header and footer, the language menu, the rotating menu on Home (`Turntable`), the film, and the two forms.

## Languages

English, Traditional Chinese (`zh-hant`), Spanish (`es`), French (`fr`) and Japanese (`ja`). English is the original; the rest are translations of it.

- **Where the translations are**: `app/_i18n/tables`, one file per page. Each row is the English text, then that text in Traditional Chinese, Spanish, French and Japanese, in that order.
- **To change a translation**: edit its row.
- **To change the English**: change it in the view, then change the row's English to match. A row is found by its English text, so text with no matching row is shown in English.
- **To add text**: write it in the view inside `t("…")` and add a row for it.
- **Not translated**: drink and series names, shop names, addresses and "Modern Beverage Shop". On the Traditional Chinese menu each drink also shows the Chinese name the shops use; those are in `ZH_NAMES` in `app/_i18n/tables/menu.ts`.
- **Matcha is never described as extracted**, in any language. Only tea lattes and frappes are.
- **Emails from the forms stay in English**, whatever the language of the page. The email says which language the page was in.
- **To add a language**: add it to `LOCALES` and `LANGUAGES` in `app/_i18n/config.ts`, then add a column to every row of every table.

Chinese and Japanese are set in the visitor's own system font, chosen by the `lang` attribute on the page wrapper in `app/[lang]/layout.tsx`. Jost has no Chinese or Japanese characters.

## Styling

Pages are styled inline, element by element. `app/globals.css` holds only the page base, the rotating menu (`.tp-`) and the floating cups on the Menu page (`.mp-`). The one typeface is Jost, loaded in `app/layout.tsx` and used everywhere as `var(--font-jost)`.

## Pictures

- `public/images/drinks`: one 4:5 picture per drink. Every cup is cut to the same size and stands on the same line. The Menu page finds a drink's picture by its name, lower case with dashes.
- `public/images/cups`: cups cut out of their backgrounds, for the rotating menu and the Menu page title.
- `public/brand`: the Teapresso wordmark and the Chinese name, as vector files. Use these files; do not retype the name.

## Changing the menu

Edit the `SERIES` list at the top of `app/_views/MenuView.tsx`. To add a drink, add its line and put its picture in `public/images/drinks`. If it is made of something not yet on the menu, add a row for that ingredient in `app/_i18n/tables/menu.ts`; until then the ingredient shows in English.

## Enquiry forms

Both forms post to `app/api/contact/route.ts`, which sends the email through Resend. Which inbox an enquiry goes to is decided there, on the server; no address is shown on any page. `RESEND_API_KEY` and `RESEND_DOMAIN` must be set where the site is hosted.
