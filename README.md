# MP Manyike Attorneys Inc.

A modern single-page law firm website built with React and Vite for MP Manyike Attorneys Inc.

## Features

- Responsive single-page layout with a modern green-and-white legal brand aesthetic.
- Services section covering the firm practice areas from the content brief.
- Consultation form that can send a prefilled enquiry by WhatsApp or send an enquiry email to info@mpmanyikeattorneys.co.za.
- Direct WhatsApp call-to-action using 081 899 4659.
- Contact section with email, WhatsApp, and office address.

## Development

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
```

## Azure hosting with live updates

This project is prepared for Azure Static Web Apps, which is the best fit for this React + Vite site.

How it works:

- The site is hosted on Azure Static Web Apps.
- Every change you push to the `main` branch triggers a GitHub Actions deployment.
- Once the deploy finishes, the live Azure site updates automatically.

Setup steps:

1. Create a GitHub repository for this project and push the code to the `main` branch.
2. In Azure Portal, create a new `Static Web App` resource.
3. When Azure asks for deployment source, connect it to the GitHub repository.
4. In the GitHub repository secrets, add `AZURE_STATIC_WEB_APPS_API_TOKEN` using the deployment token from Azure.
5. Azure and GitHub will use `.github/workflows/azure-static-web-apps.yml` to build and publish the site.

Important note:

- Editing files directly in VS Code changes the live website only after you commit and push those changes to GitHub. Azure does not update from local file edits by itself.
- If you want instant preview while editing locally, keep using `npm run dev`. That is your live local preview, while Azure is your public hosted version.

Azure-specific files added:

- `.github/workflows/azure-static-web-apps.yml`
- `public/staticwebapp.config.json`

## Notes

- The enquiry email action uses FormSubmit's AJAX endpoint to deliver messages to info@mpmanyikeattorneys.co.za and show success/failure feedback in the UI.
- FormSubmit may require a one-time activation confirmation for the destination email address before emails begin delivering normally.