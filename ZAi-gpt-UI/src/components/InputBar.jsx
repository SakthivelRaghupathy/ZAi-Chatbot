export default function InputBar() {
  return (
    <div className="border-t p-4 flex gap-2">
      <input
        className="flex-1 border rounded px-3 py-2"
        placeholder="Ask ZAi GPT..."
      />
      <button className="bg-black text-white px-4 rounded">Run</button>
    </div>
  );
}
