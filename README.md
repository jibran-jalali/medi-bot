# MediAssist

Premium AI medical receptionist showcase for the fictional Kareem Medical Center in Clifton, Karachi.

## Features

- Next.js 14 App Router with strict TypeScript
- Three-panel premium medical dashboard interface
- Guided booking flow for specialty, doctor, date, time, name, phone, and confirmation
- Doctor finder flow based on patient concern
- Groq streaming chat using `llama-3.3-70b-versatile`
- Hardcoded clinic data in `lib/clinicData.ts`
- Responsive mobile layout with fixed chat input
- WhatsApp-deployment friendly architecture: the chat API is stateless and can be reused behind a WhatsApp webhook

## Setup

```bash
npm install
cp .env.local.example .env.local
```

Add your Groq key:

```bash
GROQ_API_KEY=your_groq_api_key_here
```

Run locally:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

## WhatsApp Deployment Notes

This app includes a deploy-ready WhatsApp Business Cloud API webhook at `/api/whatsapp`.

Use `GET /api/whatsapp` for Meta webhook verification and `POST /api/whatsapp` for incoming messages. Incoming WhatsApp text is passed through the same MediAssist clinic prompt and sent back through the WhatsApp Graph API.

Required production env vars for WhatsApp would usually include:

```bash
GROQ_API_KEY=
WHATSAPP_ACCESS_TOKEN=
WHATSAPP_PHONE_NUMBER_ID=
WHATSAPP_VERIFY_TOKEN=
```

## Screenshot

Add portfolio screenshots here after deployment.
