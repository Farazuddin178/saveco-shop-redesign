# SaveCo Shop: new design concept

A working prototype of a simpler SaveCo shop panel, built for kirana owners who read little or no English.

**Live demo:** https://farazuddin178.github.io/saveco-shop-redesign/

> Design concept only. All shops, customers, riders, orders and money figures are sample data, stored in your own browser. Nothing connects to the real SaveCo system.

## What is different from the current shop panel

| Current panel | This design |
|---|---|
| About 40 boxes on the home screen, same things shown 3 to 6 times | One yellow "what to do now" box, 4 number tiles, then charts and lists |
| A sidebar of 11 fold-out menus and about 30 pages | 11 screens in 3 plain groups (Daily work, Business, Shop). No fold-outs. Phone: 5 big buttons at the bottom plus a "More" page |
| Internal codes like `#12`, `#13`, `#20` and words like CRM, POS, SKU, Shrinkage | Plain words and pictures: Customers, Counter bill, Stock, Damaged |
| Headline numbers that are not real (1,480 shoppers when 2 are listed) | Every number is counted from the list right below it |
| Rider rates page says "not authorized" | Rider pay is shown read-only, so the owner can see it |
| Customer phone numbers and addresses shown in full | Only name and area are shown; phone numbers stay hidden |
| No FSSAI licence field | FSSAI asked for in Shop settings, shown first because food shops need it |
| English only, text heavy | Hindi and English, big icons and product pictures |
| No help for first-time users | A lightbulb on every screen: it highlights one part at a time and says what it does, with Next and Back |

## Where each old page went

| Old sidebar | New screen |
|---|---|
| Dashboard | Home |
| Orders: Picking, Ready for Billing, Ready for Pickup, Rider Assigned, Out for Delivery, Delivered, Returns, Cancelled | Orders (one page, grouped by step, returns and cancelled at the bottom) |
| Riders & Delivery: Delivery Partners, Rider Program & Rates, Rider Payouts | Delivery (tabs: Riders, Rider pay, Payouts) |
| In-Store Billing (POS): Create Bill, All Bills, Product Barcode | Counter bill (tabs: New bill, Bills today; Scan barcode button) |
| Products, Stock & Damage Audit: My Products, Requested, Pending Acceptances, Inventory Dashboard, Damage Write-Off, Loss & Wastage, Stock History | Stock (tabs: My items, Warehouse, Damaged, History) |
| Reports | Money |
| Mini CRM | Customers |
| Coupons & Offers: All Coupons, Create Coupon, Offers | Offers |
| Store Staff & HR: Attendance Roster, Employee List, Add Employee | Staff |
| Shop Settings | Settings |
| (none) | Help |

## Screens

- **Home**: what needs attention now, today's numbers, sales this week, latest orders, items running low
- **Orders**: grouped by step (New, Packing, Ready, On the way) with one big action button per order, cash or paid tag on each
- **Delivery**: free and busy riders, orders waiting for a rider, give an order to a rider in 2 taps, take cash from a rider, rider pay and weekly payouts
- **Counter bill**: tap item pictures to build a bill for walk-in customers, then Cash or UPI. Stock goes down by itself
- **Stock**: picture cards with plus and minus, a show or hide switch, warehouse deliveries to accept, damaged items, and a history of every change
- **Money**: what the shop gets this week, how it is counted, top selling items, past payouts
- **Customers**: regular and new customers, orders and spend
- **Offers**: create an offer in 2 steps, switch offers on or off
- **Staff**: mark Present, Half day or Absent with one tap, add staff
- **Settings**: shop details, delivery distance, documents with clear status
- **Help**: open the guide, change language, get a test order

## Run it

No build step. Open `index.html` through any static server, for example:

```
python -m http.server 8000
```

Then visit http://localhost:8000. Add `?lang=hi` to the URL to start in Hindi.

## Notes

- Plain HTML, CSS and JavaScript. All screen text is in `strings.js` (English and Hindi). Icons by [Phosphor](https://phosphoricons.com) (MIT). Product pictures by [Twemoji](https://github.com/jdecked/twemoji) (CC-BY 4.0). Font: Mukta (Google Fonts, OFL).
- Fee, delivery and rider rates are sample values, not SaveCo's real rates.
