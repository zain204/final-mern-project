import MessageItem from "./MessageItem";

export default function MessageList({ messages, onDelete }) {
  return (
    <div id="messages-section" className="messages-section">
      <h2>Your Messages</h2>
      <ul className="messages-list">
        {messages.map((msg) => (
          <MessageItem
            key={msg._id}
            message={msg}
            onDelete={() => onDelete(msg._id)}
          />
        ))}
      </ul>
    </div>
  );
}
