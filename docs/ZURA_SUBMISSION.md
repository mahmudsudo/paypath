# Zura Hack: Beta Edition — PayPath

## Track
Fintech & Payments

## Project summary
PayPath helps people compare payment routes by the amount a recipient is expected to receive, not by headline processing rates. A user enters the amount, source and destination currencies, and the FX rate offered by a provider. PayPath applies transparent percentage and fixed-fee assumptions to bank transfer, card checkout, wallet and stablecoin-style scenarios, then ranks the estimated net proceeds.

## Problem
A route with a low advertised percentage can still be expensive after fixed fees and currency conversion. People often compare incomplete fee numbers and discover the real cost only after initiating a transfer.

## Solution
PayPath makes the arithmetic visible:
1. Enter the transfer amount and currencies.
2. Enter the FX rate supplied by the provider.
3. Compare the fee, effective fee percentage, settlement estimate and net destination amount for each route.
4. Edit the assumptions to reflect actual quotes and immediately see the ranking change.

## What is implemented
- Responsive browser interface.
- Deterministic route-cost engine.
- Percentage and fixed-fee modelling.
- Explicit FX conversion after fees.
- Ranking by recipient net proceeds.
- Editable assumptions and input validation.
- Automated unit tests and CI.
- Render deployment blueprint.

## What is deliberately not claimed
PayPath is a prototype, not a bank, payment processor or wallet. It does not connect to accounts, initiate transfers, custody funds or fetch live provider prices. Its default fee assumptions are illustrative. The user must enter provider-specific quotes and independently confirm fees, FX, limits, settlement and eligibility.

## Repository
https://github.com/mahmudsudo/paypath

## Demo URL
Add the deployed Render URL after the service is created and smoke-tested.

## Prior work and AI disclosure
The PayPath prototype was created during the Zura Hack build window using AI-assisted development. The public repository contains the submitted implementation. No external provider SDK or payment API is represented as integrated.
