# Veil

Masks personal details on-device before a cloud AI answers, so your sensitive data never leaves the browser unmasked.

**Live demo:** https://veil-a3c80.web.app
**Demo video:** https://youtu.be/u8mZu_yHvpM

## How it works
1. Chrome's on-device model (Gemini Nano, via Firebase AI Logic) masks names, addresses and ID numbers. Emails and phone numbers are masked with a pattern-based fallback.
2. Only the masked text is sent to a cloud Gemini model, which writes the answer.

## Built with
Firebase AI Logic, Gemini API, Chrome Prompt API, Gemini Nano, Firebase App Check, Firebase Hosting, JavaScript, Vite.

## Run it locally
1. Install Node.js and Chrome Desktop 139 or newer.
2. Run `npm install`.
3. Create a `.env` file with your Firebase config and reCAPTCHA site key (see `src/firebase.js`).
4. Run `npm run dev` and open the local address.

Don't commit `.env`.

## License
MIT
