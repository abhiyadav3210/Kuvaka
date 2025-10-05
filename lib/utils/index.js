import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export function formatTime(timestamp) {
  const date = new Date(timestamp);
  const now = new Date();
  const diffInHours = (now - date) / (1000 * 60 * 60);

  if (diffInHours < 1) {
    return "Just now";
  } else if (diffInHours < 24) {
    return `${Math.floor(diffInHours)}h ago`;
  } else if (diffInHours < 48) {
    return "Yesterday";
  } else {
    return date.toLocaleDateString();
  }
}

export function generateDummyMessages(count = 3) {
  const messages = [];
  const aiResponses = [
    "That's an interesting question! Let me help you with that.",
    "I understand what you're asking. Here's my perspective on this topic.",
    "Based on my knowledge, I can provide you with the following information.",
    "That's a great point! Let me elaborate on that for you.",
    "I'd be happy to assist you with this query.",
  ];

  const userQuestions = [
    "What do you think about this topic?",
    "Can you help me understand this better?",
    "I have a question about artificial intelligence.",
    "What are the best practices for this?",
    "How does this technology work?",
  ];

  for (let i = 0; i < count; i++) {
    const timestamp = Date.now();
    const uniqueId = `${timestamp}_${Math.random().toString(36).substr(2, 9)}`;

    // User message
    messages.push({
      id: `user_${uniqueId}_${i}`,
      content: userQuestions[i % userQuestions.length],
      sender: "user",
      timestamp: new Date(Date.now() - (count - i) * 60000).toISOString(),
    });

    // AI response
    messages.push({
      id: `ai_${uniqueId}_${i}`,
      content: aiResponses[i % aiResponses.length],
      sender: "ai",
      timestamp: new Date(
        Date.now() - (count - i) * 60000 + 30000
      ).toISOString(),
    });
  }

  return messages;
}

export function simulateAIResponse(userMessage) {
  const responses = [
    "That's a fascinating question! Based on my understanding, I can provide you with comprehensive information about this topic.",
    "I appreciate you asking about this. Let me break this down for you in a clear and helpful way.",
    "This is definitely worth exploring. Here's what I know about this subject matter.",
    "Great question! I can see why you're curious about this. Let me share some insights.",
    "I'm glad you brought this up. This is actually quite an interesting topic to discuss.",
    "Interesting perspective! Let me provide some additional context to help clarify this.",
    "I understand your concern. Here's a detailed explanation that should help.",
    "That's a common question many people have. Allow me to explain in simple terms.",
  ];

  return responses[Math.floor(Math.random() * responses.length)];
}
