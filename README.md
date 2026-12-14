# Recipe · a Hack Club YSWS

Build a hardware project, write the recipe on Instructables so anyone can remake it, and enter it in a live contest. For teens 13–18.

Live at **https://recipe.briyan.xyz** (GitHub Pages).

## What's here

Plain static HTML, no build step. Each page is a two-page notebook spread drawn at 1440×900 and scaled to fit the window; under 960px wide it reflows into one column.

| Page | Path |
| --- | --- |
| Cover | `/` |
| The method | `/method/` |
| Writing the recipe | `/tutorial/` |
| The cookbook | `/cookbook/` |
| The pantry (prizes) | `/pantry/` |
| House rules | `/rules/` |
| Your kitchen | `/kitchen/` |

- `assets/css/site.css`: shared styles and the phone layout
- `assets/js/site.js`: fits the spread to the window; "not open yet" notes on the kitchen form
- `assets/fonts/BriHand.woff2`: Bri Hand, made from Briyan's handwriting
- `assets/img/`: photos from Hack Club sites (Blueprint, Highway, hackclub.com); prize photos from the Stardance shop

## Not final yet

Points, prize prices, parts funding and the rules are placeholders until launch. The kitchen form doesn't submit anywhere yet.

## Run locally

```sh
python3 -m http.server 8000
```

Made by Julia, Briyan and Tanuki at Hack Club.
