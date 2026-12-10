# Sir Wasif Tuition Center — Next.js

    cp .env.example .env.local   # add GROQ_API_KEY (https://console.groq.com/keys)
    npm install
    npm run dev                  # http://localhost:3000
    npm run build && npm start

- Chatbot: app/api/chat/route.ts -> Groq, model openai/gpt-oss-120b (override with GROQ_MODEL). Key stays server-side.
- WhatsApp: number + links in lib/site.ts. Contact form opens wa.me with the filled message.
- Gallery: public/gallery/g01..g15.jpg (206px originals - replace same filenames with high-res files). Captions in lib/site.ts.
- Fonts via next/font/google: first build needs internet.
- On Vercel: add GROQ_API_KEY in Project Settings > Environment Variables.
