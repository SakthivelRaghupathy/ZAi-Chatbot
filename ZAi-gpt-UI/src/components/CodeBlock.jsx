import { useState } from "react";

export default function CodeBlock({ code }) {
  const [copied, setCopied] = useState(false);

  const copyCode = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="relative bg-black text-white rounded p-4">
      <button
        onClick={copyCode}
        className="absolute top-2 right-2 text-xs bg-gray-700 px-2 py-1 rounded"
      >
        {copied ? "Copied ✓" : "Copy"}
      </button>
      <pre className="overflow-x-auto">{code}</pre>
    </div>
  );
}
