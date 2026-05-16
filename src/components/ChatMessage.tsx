type Props = {
  role: 'user' | 'assistant';
  content: string;
};

export function ChatMessage({ role, content }: Props) {
  const isUser = role === 'user';
  return (
    <div className={`chat-msg chat-msg--${role}`}>
      <span className="chat-msg__avatar" aria-hidden>
        {isUser ? '>' : '{}'}
      </span>
      <div className="chat-msg__bubble">
        <span className="chat-msg__meta">{isUser ? 'you' : 'assistant'}</span>
        <p className="chat-msg__text">{content}</p>
      </div>
    </div>
  );
}
