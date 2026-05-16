/**
 * Tiny OpenAI proxy — keeps OPENAI_API_KEY off the browser.
 * Run: npm run chat-proxy  (default http://localhost:8787)
 *
 * Frontend: VITE_CHAT_API_URL=http://localhost:8787
 */
import 'dotenv/config';
import cors from 'cors';
import express from 'express';
import { readFileSync } from 'fs';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const kbPath = join(__dirname, '../src/data/knowledgeBase.json');
const kbJson = readFileSync(kbPath, 'utf8');

const app = express();
app.use(cors({ origin: true }));
app.use(express.json({ limit: '256kb' }));

const PORT = Number(process.env.CHAT_PROXY_PORT || 8787);
const MODEL = process.env.OPENAI_MODEL || 'gpt-4o-mini';

app.get('/', (_req, res) => {
  res.type('html').send(`<!DOCTYPE html>
<html><head><meta charset="utf-8"><title>Portfolio chat proxy</title></head>
<body style="font-family:system-ui;max-width:36rem;margin:2rem auto;line-height:1.5">
  <h1>Portfolio chat proxy</h1>
  <p>This is an <strong>API backend</strong>, not the portfolio website. There is no page here on purpose.</p>
  <ul>
    <li><code>GET /health</code> — health check (JSON)</li>
    <li><code>POST /api/chat</code> — chat completion (used by your Vite app)</li>
  </ul>
  <p>Set <code>VITE_CHAT_API_URL=http://localhost:${PORT}</code> in your portfolio <code>.env</code>, run <code>npm run dev</code>, and use the chat widget there.</p>
</body></html>`);
});

app.get('/health', (_req, res) => {
  res.json({ ok: true, service: 'portfolio-chat-proxy' });
});

app.post('/api/chat', async (req, res) => {
  const key = process.env.OPENAI_API_KEY;
  if (!key) {
    res.status(503).json({ error: 'OPENAI_API_KEY not set on server' });
    return;
  }

  const { messages, systemPrompt } = req.body ?? {};
  if (!Array.isArray(messages)) {
    res.status(400).json({ error: 'messages array required' });
    return;
  }

  const sys =
    typeof systemPrompt === 'string' && systemPrompt.trim()
      ? systemPrompt.trim()
      : `You are Marpally Anirudh's portfolio assistant. Use ONLY this JSON:\n${kbJson}`;

  const openaiMessages = [{ role: 'system', content: sys }, ...messages];

  try {
    const r = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${key}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: MODEL,
        messages: openaiMessages,
        temperature: 0.35,
        max_tokens: 512,
      }),
    });

    if (!r.ok) {
      const errText = await r.text();
      res.status(502).json({ error: errText || r.statusText });
      return;
    }

    const data = await r.json();
    const reply = data?.choices?.[0]?.message?.content?.trim();
    if (!reply) {
      res.status(502).json({ error: 'Empty model response' });
      return;
    }
    res.json({ reply });
  } catch (e) {
    res.status(500).json({ error: e instanceof Error ? e.message : 'proxy error' });
  }
});

app.listen(PORT, () => {
  console.log(`Chat proxy listening on http://localhost:${PORT}`);
  console.log(`  GET  http://localhost:${PORT}/        — info page`);
  console.log(`  GET  http://localhost:${PORT}/health   — health JSON`);
  console.log(`  POST http://localhost:${PORT}/api/chat — OpenAI proxy`);
});
