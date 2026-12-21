// Doivo Ads portal config. Set gatewayUrl after gateway deploy.
window.DOIVO_ADS = {
  gatewayUrl: "", // e.g. "https://api.doivoai.com"
  // Gateway integration points (existing worker):
  // POST /events/note        impression/click beacons (aggregate only)
  // GET  /ads/stats          advertiser impressions/clicks/CTR/spend
  // GET  /ads/wallet         balance + ledger
  // POST /ads/topup-request  manual/crypto top-up request (tx hash)
  // POST /ads/topup/invoice  NOWPayments auto-crypto invoice (when enabled)
  // GET  /ads/active         live campaigns for the main site slot
  pricing: { starterCpc: 0.10, growthCpc: 0.15, minDailyBudget: 5 }
};
