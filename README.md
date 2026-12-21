# SaveCo Shop: new design concept

A working prototype of a simpler SaveCo shop panel, built for kirana owners who read little or no English.

**Live demo:** https://farazuddin178.github.io/saveco-shop-redesign/

> Design concept only. All shops, customers, orders and money figures are sample data, stored in your own browser. Nothing connects to the real SaveCo system.

## What is different from the current shop panel

| Current panel | This design |
|---|---|
| About 40 boxes on the home screen, same things shown 3 to 6 times | One yellow "what to do now" box, 4 number tiles, then charts and lists |
| Internal codes like `#8`, `#12`, `#20` on screen | Plain words and pictures only |
| Many bright colours used as decoration | Colour has a meaning: green = OK / action, yellow = needs attention, red = problem |
| English only, text heavy | Hindi and English, big icons, product pictures, and a speaker button on every card that reads it aloud |
| No help for first-time users | A game-style tour: short levels, one step at a time, the owner taps the real buttons, earns stars |
| Order status hidden in menus | Every order card has one big button for the next step: Start packing, Packing done, Give to rider, Delivered |

## Screens

- **Home**: what needs attention now, today's numbers, sales this week, learning levels, latest orders, items running low
- **Orders**: grouped by step (New, Packing, Ready, On the way) with one action button per order
- **Stock**: picture cards with big plus and minus buttons and a show or hide switch; add a new item in 3 taps
- **Money**: what the shop gets this week, how it is counted, and past payouts
- **Help**: replay the tour, change language, voice on or off, get a test order

## Run it

No build step. Open `index.html` through any static server, for example:

```
python -m http.server 8000
```

Then visit http://localhost:8000. Add `?lang=hi` to the URL to start in Hindi.

## Notes

- Plain HTML, CSS and JavaScript. Icons by [Phosphor](https://phosphoricons.com) (MIT). Product pictures by [Twemoji](https://github.com/jdecked/twemoji) (CC-BY 4.0). Font: Mukta (Google Fonts, OFL).
- Voice uses the browser's built-in speech. Hindi voice quality depends on the phone or computer.
- Fee and delivery rates on the Money screen are sample values, not SaveCo's real rates.
