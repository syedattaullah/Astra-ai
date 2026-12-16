require('dotenv').config();
const express = require('express');
const path = require('path');
const app = express();
app.use(express.json({ limit: '1mb' }));
app.use(express.static(path.join(__dirname, 'public')));

app.post('/api/chat', async (req, res) => {
  try {
    if (!process.env.OPENAI_API_KEY) {
      return res.status(503).json({ error: 'Astra is ready, but its AI key is not connected yet. Add OPENAI_API_KEY to your .env file.' });
    }
    const messages = Array.isArray(req.body.messages) ? req.body.messages.slice(-16) : [];
    const input = messages
      .filter(m => ['user', 'assistant'].includes(m.role) && typeof m.content === 'string')
      .map(m => ({ role: m.role, content: m.content.slice(0, 8000) }));
    if (!input.length || input[input.length - 1].role !== 'user') {
      return res.status(400).json({ error: 'Send a message first.' });
    }
    const response = await fetch('https://api.openai.com/v1/responses', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: process.env.OPENAI_MODEL || 'gpt-4.1-mini',
        instructions: 'You are Astra, a helpful, friendly, capable AI assistant. Be clear, accurate, and practical. If you are unsure, say so.',
        input
      })
    });
    const data = await response.json();
    if (!response.ok) return res.status(response.status).json({ error: data.error?.message || 'The AI provider returned an error.' });
    const answer = data.output?.flatMap(item => item.content || []).filter(c => c.type === 'output_text').map(c => c.text).join('\n') || 'I could not generate a reply. Please try again.';
    res.json({ reply: answer });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Something went wrong on the server. Please try again.' });
  }
});
const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Astra AI running at http://localhost:${port}`));
