# PayPath — Know what lands before you send

PayPath is a transparent payment-route comparison prototype. It compares percentage and fixed fees, applies an FX rate supplied by the user, and ranks routes by the estimated amount the recipient receives.

## Features
- Compare bank transfer, card checkout, digital wallet and stablecoin-style scenarios.
- Edit fee assumptions; no hidden provider-rate claims.
- Enter source/destination currencies and an explicit FX rate.
- Rank by recipient net proceeds; inspect fees and indicative settlement.
- Responsive interface; calculations run in the browser.
- Automated tests for fee math, FX ordering, ranking and invalid inputs.

## Run
Requires Node.js 20+.
```bash
npm test
npm start
```
Open http://localhost:3000.

## Accuracy and safety
This is a decision-support prototype, not a payment processor. It does not connect to bank accounts, initiate transfers or custody funds. Default fees are illustrative and editable, not live quotes. Settlement descriptions are estimates, not guarantees. Replace assumptions with current provider quotes and verify FX spreads, limits, network fees, compliance and recipient availability before sending. No credentials or financial account data are collected.

## Zura Hack positioning
Track: Fintech & Payments. Problem: headline fees obscure fixed charges and FX conversion, making the amount that actually arrives hard to compare. PayPath makes total cost visible and ranks routes by recipient net proceeds. Demo: enter an amount, edit a fee assumption, change FX, and show why the ranking changes.
