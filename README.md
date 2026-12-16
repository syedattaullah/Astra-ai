# Astra AI

A responsive personal AI assistant website for desktop and mobile.

## Requirements
- Node.js 18 or newer
- An OpenAI API key with API access/billing enabled

## Run locally
1. Extract this folder.
2. Open a terminal in the `astra-ai` folder.
3. Run `npm install`.
4. Copy `.env.example` to `.env`.
5. Put your API key after `OPENAI_API_KEY=` in `.env`.
6. Run `npm start`.
7. Open http://localhost:3000 in your browser.

The API key stays on the server. Do not put it in the `public` folder or share your `.env` file.

## Deploy
Deploy this Node.js app to a host that supports persistent Node servers. Set `OPENAI_API_KEY` and optionally `OPENAI_MODEL` as environment variables in the host's dashboard. Do not deploy your `.env` file.

## Notes
- This is a working starter app, not a trained foundation model. It connects to an AI model through the OpenAI API.
- API usage may cost money separately from a ChatGPT subscription.
