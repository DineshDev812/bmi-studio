# BMI Studio

BMI Studio is a responsive, browser-based BMI calculator and wellness dashboard built with React, Vite, and JavaScript. It provides an adult BMI screening reference, optional check-in history, and supportive context in dark and light themes. Measurements remain in the browser's LocalStorage; the app has no backend or account service.

## Live Demo

[![Deployed on Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-black?logo=vercel)](https://bmi-studio.vercel.app/)

Visit [bmi-studio.vercel.app](https://bmi-studio.vercel.app/) to try BMI Studio.

## Features

- Metric and imperial height and weight entry, conversion, validation, and BMI calculation
- BMI category, result gauge, adult reference range, and height-based healthy-weight context
- Optional age-aware guidance for users under 20
- Explicitly saved BMI and weight history with trend charts, delete, and clear controls
- Selectable healthy-weight reference targets and supportive recommendations
- Dark and light themes, responsive navigation, empty states, and inline feedback
- On-demand loading for charting code

## Technologies

- React 18 and JavaScript
- Vite 6
- Tailwind CSS 3 and custom CSS
- Recharts, Framer Motion, and Lucide React
- pnpm

## Local setup

Requires Node.js and pnpm. From the project directory, install dependencies and start Vite:

```sh
pnpm install
pnpm dev
```

Open the local URL printed by Vite. No environment variables are required.

## Production build

Build the static production site and optionally serve the generated files locally:

```sh
pnpm run build
pnpm run preview
```

Vite writes the deployable site to `dist/`.

## Deploy to Vercel

1. Push the reviewed project changes to the GitHub repository when you are ready to deploy.
2. In Vercel, choose **Add New → Project** and import `DineshDev812/bmi-studio`.
3. Confirm the project root is the repository root and the framework preset is **Vite**.
4. Set the install command to `pnpm install`, the build command to `pnpm run build`, and the output directory to `dist`.
5. Leave environment variables empty; this project does not require any.
6. Choose **Deploy**. Vercel will build the static app and provide a deployment URL.

The application uses only the root URL and client-side dashboard state, so it does not require a custom SPA rewrite configuration. Static assets use Vite's default root base path.

## Privacy and health context

Saved measurements and theme preference are stored in LocalStorage in the current browser. BMI is a screening measure, not a diagnosis. Adult BMI categories are not intended for people under 20; an age-specific BMI-for-age assessment is needed.
