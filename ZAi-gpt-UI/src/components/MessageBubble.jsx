import { useState } from "react";

export default function MessageBubble({ role, content }) {
  const [copied, setCopied] = useState(false);

  const isCode = content.startsWith("```");

  const codeText = isCode
    ? content.replace(/```/g, "").trim()
    : content;

  const handleCopy = () => {
    navigator.clipboard.writeText(codeText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (isCode) {
    return (
      <div className="relative bg-gray-900 text-gray-100 rounded p-4 text-sm">
        {/* Copy button */}
        <button
          onClick={handleCopy}
          className="absolute top-2 right-2 text-xs bg-gray-700 px-2 py-1 rounded hover:bg-gray-600"
        >
          {copied ? "Copied ✓" : "Copy"}
        </button>

        <pre className="overflow-x-auto">
          <code>{codeText}</code>
        </pre>
      </div>
    );
  }

  return (
    <div
      className={`p-3 rounded max-w-xl ${
        role === "user"
          ? "bg-blue-500 text-white ml-auto"
          : "bg-white"
      }`}
    >
      {content}
    </div>
  );
}
