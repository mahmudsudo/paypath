# Zura Hack: Beta Edition — PayPath

## Track
Fintech & Payments

## Project summary
PayPath helps Nigerian freelancers and small businesses compare payment routes by the amount they actually receive, not headline processing rates. For NGN local collections, it models published Paystack and Flutterwave fees, including Paystack's fixed-fee waiver and cap and Flutterwave's VAT. Users can change the amount, enter their FX quote, adjust assumptions, and rank routes by net proceeds.

## Problem
A route with a low advertised percentage can still be expensive after fixed fees, fee caps, tax and currency conversion. Freelancers often compare incomplete fee numbers and only discover the net settlement after choosing a provider.

## Solution
PayPath makes the arithmetic visible:
1. Enter the transfer amount and currencies.
2. Enter the FX rate supplied by the provider.
3. Compare the fee, effective fee percentage, settlement estimate and net destination amount for each route.
4. For NGN, start with the published local-collection fee profiles. Enter the provider's FX quote, edit custom assumptions, and immediately see the ranking change.

## What is implemented
- Responsive browser interface.
- Deterministic route-cost engine.
- Percentage, fixed, fee-cap, fixed-fee waiver and VAT modelling.
- Published Paystack and Flutterwave NGN local-collection fee profiles with official source links.
- Explicit FX conversion after fees.
- Ranking by recipient net proceeds.
- Editable assumptions and input validation.
- Automated unit tests and CI.
- Render deployment blueprint.

## What is deliberately not claimed
PayPath is a prototype, not a bank, payment processor or wallet. It does not connect to accounts, initiate transfers, custody funds or fetch live provider prices. Paystack and Flutterwave profiles reflect published Nigeria pricing pages last checked 20 Dec 2026; they are not live APIs and merchant contracts can differ. Other routes are illustrative. The user must independently confirm current fees, VAT, FX, limits, settlement and eligibility.

## Repository
https://github.com/mahmudsudo/paypath

## Demo URL
Add the deployed Render URL after the service is created and smoke-tested.

## Prior work and AI disclosure
The PayPath prototype was created during the Zura Hack build window using AI-assisted development. The public repository contains the submitted implementation. No external provider SDK or payment API is represented as integrated.

## Pricing references
- Paystack: https://paystack.com/pricing
- Flutterwave: https://www.flutterwave.com/ng/pricing
