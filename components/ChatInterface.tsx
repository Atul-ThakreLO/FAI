"use client";

import { useState, useRef, useEffect } from "react";
import { Send, FileText, Loader2, Trash2 } from "lucide-react";
import ReactMarkdown from "react-markdown";

interface Message {
  role: "user" | "assistant";
  content: string;
}

export default function ChatInterface() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [caseStudy, setCaseStudy] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showCaseStudyInput, setShowCaseStudyInput] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage: Message = { role: "user", content: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [...messages, userMessage],
          caseStudy,
        }),
      });

      if (!response.ok) throw new Error("Failed to get response");

      const reader = response.body?.getReader();
      const decoder = new TextDecoder();
      let assistantMessage = "";

      if (reader) {
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          const chunk = decoder.decode(value);
          assistantMessage += chunk;

          setMessages((prev) => {
            const newMessages = [...prev];
            const lastMessage = newMessages[newMessages.length - 1];

            if (lastMessage?.role === "assistant") {
              newMessages[newMessages.length - 1] = {
                role: "assistant",
                content: assistantMessage,
              };
            } else {
              newMessages.push({
                role: "assistant",
                content: assistantMessage,
              });
            }

            return newMessages;
          });
        }
      }
    } catch (error) {
      console.error("Error:", error);
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "Sorry, I encountered an error. Please try again.",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleClearChat = () => {
    setMessages([]);
  };

  const handleClearCaseStudy = () => {
    setCaseStudy("");
    setMessages([]);
    setShowCaseStudyInput(true);
  };

  return (
    <div className="flex h-screen bg-linear-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
      <div className="flex flex-col w-full max-w-6xl mx-auto p-4 gap-4">
        {/* Header */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
          <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-2">
            Case Study Chatbot
          </h1>
          <p className="text-gray-600 dark:text-gray-300">
            Upload your case study and ask questions about it
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-4 flex-1 h-full overflow-hidden">
          {/* Case Study Panel */}
          <div className="lg:w-1/3  bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 flex flex-col">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <FileText className="text-blue-500" size={24} />
                <h2 className="text-xl font-semibold text-gray-800 dark:text-white">
                  Case Study
                </h2>
              </div>
              {caseStudy && (
                <button
                  onClick={handleClearCaseStudy}
                  className="text-red-500 hover:text-red-700 transition-colors"
                  title="Clear case study"
                >
                  <Trash2 size={20} />
                </button>
              )}
            </div>

            {showCaseStudyInput ? (
              <div className="flex flex-col gap-4 flex-1">
                <textarea
                  value={caseStudy}
                  onChange={(e) => setCaseStudy(e.target.value)}
                  placeholder="Paste your case study here..."
                  className="flex-1 p-4 border border-gray-300 dark:border-gray-600 rounded-lg resize-none focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                />
                <button
                  onClick={() => setShowCaseStudyInput(false)}
                  disabled={!caseStudy.trim()}
                  className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
                >
                  Load Case Study
                </button>
              </div>
            ) : (
              <div className="flex flex-col gap-4 flex-1 h-min">
                <div className="p-4 h-[500px]  bg-gray-50 dark:bg-gray-700 rounded-lg">
                  <div className="h-full overflow-y-scroll">
                    <p className="text-sm text-gray-700 dark:text-gray-300 whitespace-pre-wrap">
                      {caseStudy}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setShowCaseStudyInput(true)}
                  className="text-blue-500 hover:text-blue-700 transition-colors text-sm"
                >
                  Edit Case Study
                </button>
              </div>
            )}
          </div>

          {/* Chat Panel */}
          <div className="flex-1 bg-white dark:bg-gray-800 rounded-lg shadow-lg flex flex-col">
            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {messages.length === 0 ? (
                <div className="flex items-center justify-center h-full text-gray-400 dark:text-gray-500">
                  <p className="text-center">
                    {caseStudy
                      ? "Start asking questions about your case study..."
                      : "Load a case study to begin chatting"}
                  </p>
                </div>
              ) : (
                messages.map((message, index) => (
                  <div
                    key={index}
                    className={`flex ${
                      message.role === "user" ? "justify-end" : "justify-start"
                    }`}
                  >
                    <div
                      className={`max-w-[80%] rounded-lg p-4 ${
                        message.role === "user"
                          ? "bg-blue-500 text-white"
                          : "bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-white"
                      }`}
                    >
                      {message.role === "user" ? (
                        <p className="whitespace-pre-wrap">{message.content}</p>
                      ) : (
                        <div className="prose prose-sm dark:prose-invert max-w-none">
                          <ReactMarkdown
                            components={{
                              // Style headers
                              h1: ({ children }) => (
                                <h1 className="text-xl font-bold mb-2">
                                  {children}
                                </h1>
                              ),
                              h2: ({ children }) => (
                                <h2 className="text-lg font-bold mb-2">
                                  {children}
                                </h2>
                              ),
                              h3: ({ children }) => (
                                <h3 className="text-base font-bold mb-1">
                                  {children}
                                </h3>
                              ),
                              // Style lists
                              ul: ({ children }) => (
                                <ul className="list-disc list-inside mb-2 space-y-1">
                                  {children}
                                </ul>
                              ),
                              ol: ({ children }) => (
                                <ol className="list-decimal list-inside mb-2 space-y-1">
                                  {children}
                                </ol>
                              ),
                              // Style code
                              code: ({ children, className }) => {
                                const isInline = !className;
                                return isInline ? (
                                  <code className="bg-gray-200 dark:bg-gray-600 px-1 py-0.5 rounded text-sm">
                                    {children}
                                  </code>
                                ) : (
                                  <code className="block bg-gray-200 dark:bg-gray-600 p-2 rounded text-sm overflow-x-auto">
                                    {children}
                                  </code>
                                );
                              },
                              // Style paragraphs
                              p: ({ children }) => (
                                <p className="mb-2 last:mb-0">{children}</p>
                              ),
                              // Style links
                              a: ({ children, href }) => (
                                <a
                                  href={href}
                                  className="text-blue-600 dark:text-blue-400 underline"
                                  target="_blank"
                                  rel="noopener noreferrer"
                                >
                                  {children}
                                </a>
                              ),
                              // Style bold
                              strong: ({ children }) => (
                                <strong className="font-bold">
                                  {children}
                                </strong>
                              ),
                            }}
                          >
                            {message.content}
                          </ReactMarkdown>
                        </div>
                      )}
                    </div>
                  </div>
                ))
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Form */}
            <div className="border-t border-gray-200 dark:border-gray-700 p-4">
              {messages.length > 0 && (
                <button
                  onClick={handleClearChat}
                  className="mb-2 text-sm text-red-500 hover:text-red-700 transition-colors"
                >
                  Clear Chat
                </button>
              )}
              <form onSubmit={handleSubmit} className="flex gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder={
                    caseStudy
                      ? "Ask a question about the case study..."
                      : "Load a case study first..."
                  }
                  disabled={!caseStudy || isLoading}
                  className="flex-1 p-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white disabled:bg-gray-100 disabled:cursor-not-allowed"
                />
                <button
                  type="submit"
                  disabled={!input.trim() || !caseStudy || isLoading}
                  className="bg-blue-500 text-white p-3 rounded-lg hover:bg-blue-600 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors flex items-center justify-center min-w-12"
                >
                  {isLoading ? (
                    <Loader2 className="animate-spin" size={20} />
                  ) : (
                    <Send size={20} />
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
