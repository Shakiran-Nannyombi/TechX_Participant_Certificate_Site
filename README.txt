TechX Uganda 2026 participant certificate site
1. Deploy this folder on Vercel (same as the Nano generator).
2. Save feedback to a Google Sheet:
   a. Create a Google Sheet. Extensions > Apps Script. Paste apps-script.gs.
   b. Deploy > New deployment > Web app. Execute as: Me. Who has access: Anyone. Copy the Web app URL.
   c. Paste that URL into config.js between the quotes, then redeploy the site.
   Until you do this, feedback stays only in the visitor's own browser.
3. Feedback columns: name, institution, IEEE member (gives your IEEE vs non-IEEE split), what they attended, rating, most valuable, improve, attend again, OK to quote.
