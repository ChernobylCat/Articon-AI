# Articon AI

An AI-powered art generation platform integrating various AI models and payment processing.

## Features
- **AI Generation**: Integrates OpenAI and Replicate for image generation.
- **Payments**: Midtrans integration for transactions.
- **Authentication**: Secure user access via Clerk.
- **Storage**: AWS S3 for saving generated assets.

## Tech Stack
- Next.js
- MongoDB & Mongoose
- OpenAI & Replicate APIs
- Midtrans (Payment Gateway)
- Tailwind CSS

## Getting Started

1. **Install Dependencies:**
   ```bash
   pnpm install
   ```

2. **Configure Environment:**
   Set `.env` with API keys for AI services, Clerk, AWS, and Midtrans.

3. **Run in Development:**
   ```bash
   pnpm dev
   ```
