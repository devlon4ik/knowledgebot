# KnowledgeBot 🤖

**Turn your company knowledge into an AI support assistant**

KnowledgeBot is a SaaS platform that allows companies to upload their documents and create an AI chatbot trained on their own knowledge base. The chatbot can be embedded into any website as a customer support widget.

## Features

- 📁 **Multi-format uploads** - PDF, DOCX, TXT, URLs, and pasted text
- 🤖 **AI-powered answers** - Responses based only on your knowledge base
- 💬 **ChatGPT-like playground** - Test and refine your chatbot
- 🎨 **Customizable widget** - Match your brand colors and style
- 📊 **Analytics** - Track conversations and satisfaction
- 💰 **Billing** - Free, Pro, and Business plans

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Icons:** Lucide React
- **Deployment:** Vercel

## Quick Start

### Development

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Open http://localhost:3000
```

### Demo Credentials

- Email: `demo@northstarcrm.com`
- Password: `password123`

## Deployment

### Deploy to Vercel

1. Push to GitHub:
```bash
git remote add origin https://github.com/yourusername/knowledgebot.git
git push -u origin main
```

2. Import on [Vercel](https://vercel.com/new):
   - Go to vercel.com
   - Click "New Project"
   - Import your GitHub repository
   - Click "Deploy"

3. Your app will be live at `https://yourproject.vercel.app`

## Project Structure

```
knowledgebot/
├── src/
│   ├── app/
│   │   ├── page.tsx              # Landing page
│   │   ├── auth/                 # Authentication pages
│   │   ├── dashboard/            # App dashboard & pages
│   │   └── onboarding/           # New user flow
│   ├── lib/
│   │   ├── mock-data.ts          # Demo data
│   │   ├── auth-context.tsx      # Auth state management
│   │   └── utils.ts              # Helper functions
│   └── types/
│       └── index.ts              # TypeScript interfaces
├── public/
└── package.json
```

## Pricing Plans

| Plan | Price | Chatbots | Documents | Messages/Month |
|------|-------|----------|-----------|----------------|
| Free | $0 | 1 | 5 | 100 |
| Pro | $29/mo | 3 | 100 | 5,000 |
| Business | $99/mo | 10 | Unlimited | 25,000 |

## License

MIT

---

Built with ❤️ using Next.js and Vercel
