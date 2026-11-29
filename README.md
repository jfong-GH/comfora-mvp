# Comfora MVP — The Science of Comfort

A responsive React/Vite prototype for the first Comfora website.

## What is included
- Premium, warm-neutral landing page
- Responsive layout for desktop and mobile browsers
- Five-question comfort-preference assessment
- Transparent, rule-based illustrative matching (not medical advice)
- Sofa knowledge section

## Important prototype limitations
- The sofa profiles are fictional placeholders, not real products.
- Matching is a simple demonstration algorithm, not a validated ergonomic assessment or AI model.
- The optional email field does not submit or store data.
- No customer database, authentication, payment, analytics, or WhatsApp integration is connected yet.
- Replace all sample content with verified product specifications and test with real users before making product-fit claims.

## Run locally
1. Install Node.js (LTS): https://nodejs.org/
2. Open this folder in Visual Studio Code.
3. Open Terminal in VS Code and run:

   ```bash
   npm install
   npm run dev
   ```

4. Open the local URL shown in the terminal (usually http://localhost:5173).

## Build for production
```bash
npm run build
npm run preview
```

## Publish
Recommended beginner route:
1. Create a GitHub repository named `comfora-mvp`.
2. Upload the contents of this folder (not the ZIP itself).
3. Import the repository into Vercel.
4. Keep the default Vite settings: build command `npm run build`, output directory `dist`.
5. Deploy and test on your phone.

## Suggested next development steps
1. Confirm brand name, logo, colour palette, and domain availability.
2. Replace the illustrative sofa profiles with real, measured sofa specifications.
3. Add consent and privacy notice before collecting personal information.
4. Add Supabase only after deciding what customer data is genuinely necessary.
5. Add AI only after the product catalogue and recommendation rules are reliable.
