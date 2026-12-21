# Doivo Ads Portal — ads.doivoai.com

Separate advertiser portal, separate from the main Doivo site. Main site keeps only an
"Advertise" link that opens this portal.

## Pages
- `index.html` — landing: benefits, placements, pricing (CPC $0.10 / $5-day vs typical $1 / $50), how it works, FAQ
- `login.html` — advertiser signup / sign in (demo: any email opens demo dashboard)
- `dashboard.html` — KPIs, clicks chart, campaigns + review status, ad builder with live preview,
  billing/top-up (crypto setup-pending + manual invoice), ledger. Demo data clearly labelled.
- `assets/config.js` — gateway URL + API integration points

## Gateway integration (existing worker, `~/workspace/doivo/gateway/worker.js`)
- `POST /events/note` beacons · `GET /ads/stats` · `GET /ads/wallet` · `POST /ads/topup-request`
- `POST /ads/topup/invoice` + webhook (NOWPayments, when enabled) · `GET /ads/active`
- Set `gatewayUrl` in `assets/config.js` after deploy; until then dashboard shows labelled demo data.

## DNS / deploy (later, owner step)
1. Hostinger DNS for doivoai.com: add subdomain `ads` (A/CNAME to the portal host, or a second
   website folder `domains/ads.doivoai.com/public_html` on the existing Premium plan).
2. Upload this folder there; enable SSL for ads.doivoai.com.
3. Main site "Advertise" nav/footer link → https://ads.doivoai.com
4. Add `https://ads.doivoai.com` to gateway CORS allowlist.

No push/deploy yet — preview first.
