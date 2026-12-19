# PayPath deployment checklist

## Render Blueprint

1. Open https://dashboard.render.com/blueprints.
2. Create a new Blueprint and connect https://github.com/mahmudsudo/paypath.
3. Select the repository's render.yaml and create the service.
4. Wait for the deployment to become Live.
5. Open the generated onrender.com URL and test amount entry, FX changes, fee editing, and route ranking.
6. Add that URL to docs/ZURA_SUBMISSION.md and docs/X_POST_TEMPLATE.md before posting the demo.

The app has no database or provider secrets. It does not initiate payments. The free web service may spin down after inactivity, so open it once before recording and allow the cold start to finish.

## Smoke test

- [ ] Home page loads over HTTPS.
- [ ] The default estimate appears.
- [ ] Changing the amount updates the net amounts.
- [ ] Changing the FX rate updates destination proceeds.
- [ ] Editing a route fee changes the ranking.
- [ ] Invalid zero/negative values show a useful message.
- [ ] Mobile layout remains usable.

## Submission evidence

Record the browser, not a code editor. Follow docs/DEMO_SCRIPT.md and keep the X video under two minutes. Add #zurahack and tag @zura_hack.
