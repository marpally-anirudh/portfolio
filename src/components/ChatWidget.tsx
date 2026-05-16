import { useCallback, useEffect, useRef, useState } from 'react';
import knowledgeJson from '../data/knowledgeBase.json';
import type { KnowledgeBase } from '../types/knowledge';
import { ChatInput } from './ChatInput';
import { ChatMessage } from './ChatMessage';
import { sendChatMessage, type ChatTurn } from '../services/chatService';
import './chat-widget.css';

const kb = knowledgeJson as KnowledgeBase;

const OPEN_GREETING =
  "Hi — I'm Anirudh's portfolio bot. Ask anything about Java, Kafka, UPRR work, Cineworld, TeLLaMA, notice period, or contact details. You can also tap a quick question below.";

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<ChatTurn[]>([{ role: 'assistant', content: OPEN_GREETING }]);
  const listRef = useRef<HTMLDivElement>(null);

  const scrollBottom = useCallback(() => {
    const el = listRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, []);

  useEffect(() => {
    scrollBottom();
  }, [messages, open, scrollBottom]);

  const pushAssistant = (content: string) => {
    setMessages((m) => [...m, { role: 'assistant', content }]);
  };

  const handleSend = async (text?: string) => {
    const trimmed = (text ?? input).trim();
    if (!trimmed || loading) return;
    setInput('');
    const next: ChatTurn[] = [...messages, { role: 'user', content: trimmed }];
    setMessages(next);
    setLoading(true);
    try {
      const reply = await sendChatMessage(next);
      pushAssistant(reply);
    } catch {
      pushAssistant('Something went wrong. Try again or email anirudh.marpally.diat@gmail.com.');
    } finally {
      setLoading(false);
    }
  };

  const chips = kb.faqs.slice(0, 6).map((f) => f.question);

  return (
    <>
      <button
        type="button"
        className={`chat-fab ${open ? 'chat-fab--open' : ''}`}
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls="portfolio-chat-panel"
        aria-label={open ? 'Close chat' : 'Open chat assistant'}
      >
        <span className="chat-fab__icon" aria-hidden>
          {open ? '×' : '</>'}
        </span>
        {!open && <span className="chat-fab__pulse" aria-hidden />}
      </button>

      {open && (
        <div className="chat-panel" id="portfolio-chat-panel" role="dialog" aria-label="Portfolio assistant chat">
          <header className="chat-panel__head">
            <div>
              <p className="chat-panel__title">Ask Anirudh’s portfolio</p>
              <p className="chat-panel__sub">
                {import.meta.env.VITE_CHAT_API_URL ? 'AI-assisted · grounded on profile data' : 'Offline FAQ · add proxy for OpenAI'}
              </p>
            </div>
          </header>

          <div className="chat-panel__chips" aria-label="Suggested questions">
            {chips.map((q) => (
              <button
                key={q}
                type="button"
                className="chat-chip"
                onClick={() => handleSend(q)}
                disabled={loading}
              >
                {q}
              </button>
            ))}
          </div>

          <div className="chat-panel__messages" ref={listRef}>
            {messages.map((msg, i) => (
              <ChatMessage key={`${msg.role}-${i}-${msg.content.slice(0, 24)}`} role={msg.role} content={msg.content} />
            ))}
            {loading && (
              <div className="chat-msg chat-msg--assistant chat-msg--typing">
                <span className="chat-msg__avatar" aria-hidden>
                  ···
                </span>
                <div className="chat-msg__bubble">
                  <span className="chat-typing">
                    <span />
                    <span />
                    <span />
                  </span>
                </div>
              </div>
            )}
          </div>

          <ChatInput value={input} onChange={setInput} onSend={() => handleSend()} disabled={loading} />
        </div>
      )}
    </>
  );
}
