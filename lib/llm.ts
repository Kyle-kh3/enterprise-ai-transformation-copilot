type LlmMessage = {
  role: "system" | "user" | "assistant";
  content: string;
};

export function getLlmMode() {
  return process.env.LLM_MODE || "mock";
}

export function isRealLlmEnabled() {
  const mode = getLlmMode();
  return (mode === "openai" && Boolean(process.env.OPENAI_API_KEY)) || (mode === "deepseek" && Boolean(process.env.DEEPSEEK_API_KEY));
}

export async function generateWithLlm(messages: LlmMessage[]) {
  const mode = getLlmMode();
  if (mode === "openai" && process.env.OPENAI_API_KEY) {
    return requestChatCompletion({
      url: "https://api.openai.com/v1/chat/completions",
      apiKey: process.env.OPENAI_API_KEY,
      model: process.env.OPENAI_MODEL || "gpt-4o-mini",
      messages
    });
  }

  if (mode === "deepseek" && process.env.DEEPSEEK_API_KEY) {
    return requestChatCompletion({
      url: "https://api.deepseek.com/chat/completions",
      apiKey: process.env.DEEPSEEK_API_KEY,
      model: process.env.DEEPSEEK_MODEL || "deepseek-chat",
      messages
    });
  }

  return "";
}

async function requestChatCompletion(input: {
  url: string;
  apiKey: string;
  model: string;
  messages: LlmMessage[];
}) {
  const response = await fetch(input.url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${input.apiKey}`
    },
    body: JSON.stringify({
      model: input.model,
      messages: input.messages,
      temperature: 0.2
    })
  });

  if (!response.ok) {
    throw new Error(`LLM request failed: ${response.status}`);
  }

  const data = (await response.json()) as { choices?: Array<{ message?: { content?: string } }> };
  return data.choices?.[0]?.message?.content || "";
}
