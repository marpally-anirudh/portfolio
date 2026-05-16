import type { KnowledgeBase } from '../types/knowledge';

function tokenize(s: string): string[] {
  return s
    .toLowerCase()
    .replace(/[^a-z0-9+\s]/g, ' ')
    .split(/\s+/)
    .filter(Boolean);
}

function scoreFaq(query: string, question: string, keywords: string[] | undefined): number {
  const qTokens = new Set(tokenize(query));
  let score = 0;
  for (const w of tokenize(question)) {
    if (qTokens.has(w)) score += 3;
  }
  if (keywords) {
    for (const k of keywords) {
      const kt = k.toLowerCase();
      if (query.toLowerCase().includes(kt)) score += 5;
      for (const w of tokenize(k)) {
        if (qTokens.has(w)) score += 2;
      }
    }
  }
  if (query.toLowerCase().includes(question.toLowerCase().slice(0, 12))) score += 8;
  return score;
}

/** Fallback when no OpenAI proxy is configured or request fails. */
export function answerFromKnowledgeBase(query: string, kb: KnowledgeBase): string {
  const q = query.trim();
  if (!q) {
    return 'Ask me about Java experience, Kafka, projects, notice period, or how to reach Anirudh — or tap a suggested question below.';
  }

  let bestIdx = -1;
  let bestScore = 0;
  kb.faqs.forEach((f, i) => {
    const s = scoreFaq(q, f.question, f.keywords);
    if (s > bestScore) {
      bestScore = s;
      bestIdx = i;
    }
  });

  if (bestIdx >= 0 && bestScore >= 4) {
    return kb.faqs[bestIdx].answer;
  }

  const qt = q.toLowerCase();
  if (/skill|tech|stack|spring|junit|docker|kafka/.test(qt)) {
    const flat = Object.entries(kb.skills)
      .map(([k, v]) => `${k}: ${v.join(', ')}`)
      .join('\n');
    return `Here’s a concise skills snapshot:\n\n${flat}`;
  }

  if (/project|cineworld|tellama|telugu|math|llm|portfolio/.test(qt)) {
    return kb.projects
      .map(
        (p) =>
          `• ${p.name}${p.status ? ` (${p.status})` : ''}: ${p.description}${
            p.links?.length ? ` Links: ${p.links.map((l) => `${l.label}: ${l.url}`).join(' · ')}` : ''
          }`,
      )
      .join('\n\n');
  }

  if (/who are you|about you|introduce|summary|overview/.test(qt)) {
    const p = kb.personalInfo;
    return `${p.name} — Java-focused backend engineer (${p.yearsOfExperience} yrs), ${p.location}. ${p.openTo.join(', ')}. Contact: ${p.email}`;
  }

  return (
    'I don’t have a scripted answer for that yet. Try rephrasing, pick a suggested question, or email anirudh.marpally.diat@gmail.com — I’m happy to elaborate on Spring Boot, Kafka, testing, or LLM side projects.'
  );
}

export function buildKnowledgeSystemPrompt(kb: KnowledgeBase): string {
  return [
    'You are the portfolio assistant for Marpally Anirudh.',
    'Answer ONLY using the JSON knowledge below. Be concise and professional.',
    'If something is not in the knowledge, say you are not sure and suggest contacting anirudh.marpally.diat@gmail.com.',
    '',
    JSON.stringify(kb, null, 2),
  ].join('\n');
}
