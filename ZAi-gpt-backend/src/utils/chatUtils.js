/**
 * Generate chat title from first user message
 * Rule: first 3–5 meaningful words
 */
export const generateChatTitle = (message) => {
  if (!message || typeof message !== "string") {
    return "New Chat";
  }

  // Remove extra spaces
  const cleaned = message.trim().replace(/\s+/g, " ");

  // Split into words
  const words = cleaned.split(" ");

  // Take first 4 words (ChatGPT-like)
  const titleWords = words.slice(0, 4);

  return titleWords.join(" ");
};
