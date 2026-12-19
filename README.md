# BMI Studio

BMI Studio is a thoughtful, responsive BMI calculator and wellness dashboard. It offers a simple adult BMI screening reference, private local history, a trend chart, and general wellness context in a polished dark or light interface.

## Features

- Empty-by-default metric and imperial measurement entry with accurate unit conversion and validation
- Inline BMI result gauge, category, adult reference range, and height-based weight range
- Selectable healthy-weight reference target with a visual current-weight position and difference
- Supportive recommendations and a flexible weekly nutrition, movement, strength, hydration, and sleep plan
- BMI and weight history saved explicitly to browser LocalStorage, with delete and clear controls
- Responsive BMI and weight trend charts with honest empty states when no measurements are saved
- General health insights and screening-measure context, including age-appropriate guidance for people under 20
- Dark and light themes, mobile navigation, inline validation, and toast feedback

## Technology

React, Vite, JavaScript, Tailwind CSS, Framer Motion, Lucide React, and Recharts.

## Run locally

Requires Node.js and npm.

```sh
npm install
npm run dev
```

Create a production build with `npm run build`, then preview it with `npm run preview`.

## Screenshots

Screenshots can be added here.

## Privacy and health context

Measurements are stored in browser LocalStorage on this device. BMI is a screening measure, not a diagnosis. Adult BMI categories should not be used for people under 20; BMI-for-age assessment is needed.
