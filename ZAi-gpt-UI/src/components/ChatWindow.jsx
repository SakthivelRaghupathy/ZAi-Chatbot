import MessageBubble from "./MessageBubble";

export default function ChatWindow() {
  return (
    <div className="flex-1 overflow-y-auto p-4 space-y-4">

      <MessageBubble
        role="assistant"
        content={`Here is a Python example:\n\`\`\`
numbers = [1, 2, 3, 4]
squared = [x*x for x in numbers]
print(squared)
\`\`\``}
      />

      <MessageBubble
        role="user"
        content="Explain this code"
      />

      {/* Down arrow (UI only) */}
      <button
        className="fixed bottom-20 right-6 bg-white border rounded-full p-2 shadow"
      >
        ⬇️
      </button>
    </div>
  );
}
