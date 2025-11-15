export interface Message {
  role: "user" | "assistant" | "system";
  content: string;
}

export interface ChatRequest {
  messages: Message[];
  caseStudy?: string;
}

export interface ChatResponse {
  message: string;
  error?: string;
}
