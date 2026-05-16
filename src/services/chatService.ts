import knowledgeJson from '../data/knowledgeBase.json';
import type { KnowledgeBase } from '../types/knowledge';
import { answerFromKnowledgeBase, buildKnowledgeSystemPrompt } from './localChat';

export type ChatRole = 'user' | 'assistant';

export type ChatTurn = { role: ChatRole; content: string };

const kb = knowledgeJson as KnowledgeBase;

/**
 * Sends chat to optional backend proxy (OpenAI). Browser cannot call OpenAI directly (CORS + key exposure).
 *
 * Set VITE_CHAT_API_URL=http://localhost:8787 (or your deployed proxy). Proxy reads OPENAI_API_KEY from server env.
 *
 * If unset or proxy fails, falls back to FAQ / keyword answers from knowledgeBase.json.
 */
export async function sendChatMessage(messages: ChatTurn[]): Promise<string> {
  const base = import.meta.env.VITE_CHAT_API_URL?.replace(/\/$/, '');
  const lastUser = [...messages].reverse().find((m) => m.role === 'user')?.content ?? '';

  if (!base) {
    return answerFromKnowledgeBase(lastUser, kb);
  }

  try {
    const res = await fetch(`${base}/api/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        messages,
        systemPrompt: buildKnowledgeSystemPrompt(kb),
      }),
    });

    if (!res.ok) {
      const t = await res.text();
      throw new Error(t || res.statusText);
    }

    const data = (await res.json()) as { reply?: string };
    if (!data.reply?.trim()) throw new Error('Empty reply');
    return data.reply.trim();
  } catch {
    return answerFromKnowledgeBase(lastUser, kb);
  }
}
