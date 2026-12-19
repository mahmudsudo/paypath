# PayPath — Know what lands before you send

PayPath is a transparent merchant payment-route comparison prototype. For NGN local collections it includes sourced Paystack and Flutterwave fee profiles, models fee caps/waivers/VAT, applies a user-entered FX rate, and ranks routes by the amount the merchant is expected to receive. Other currencies use editable generic scenarios.

## Features
- Compare Paystack and Flutterwave NGN local collections, direct bank transfer assumptions, and editable custom routes.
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
This is a decision-support prototype, not a payment processor. It does not connect to bank accounts, initiate transfers or custody funds. Paystack and Flutterwave NGN local collection profiles are based on their published pricing pages, last checked 20 Dec 2026; they are not live API quotes and merchant-specific terms may differ. Other routes are illustrative and editable. Settlement descriptions are estimates, not guarantees. Verify current fees, VAT, FX spreads, limits, compliance and recipient eligibility before choosing a route. No credentials or financial account data are collected.

## Zura Hack positioning
Track: Fintech & Payments. Problem: headline fees obscure fixed charges and FX conversion, making the amount that actually arrives hard to compare. PayPath makes total cost visible and ranks routes by recipient net proceeds. Demo: enter an amount, edit a fee assumption, change FX, and show why the ranking changes.

## Published pricing references
- Paystack Nigeria local collection: 1.5% + ₦100, ₦100 waived below ₦2,500, fee capped at ₦2,000; settlement typically next working day. https://paystack.com/pricing
- Flutterwave Nigeria local collection: 2% total (1.4% transaction + 0.6% platform fee), plus 7.5% VAT on transaction fees; local settlement next day. https://www.flutterwave.com/ng/pricing
