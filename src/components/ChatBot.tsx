import { useEffect, useMemo, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Send, UserRound } from "lucide-react";
import { GoogleGenerativeAI } from "@google/generative-ai";

type ChatMessage = {
  id: string;
  role: "user" | "assistant";
  content: string;
};

export default function ChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([{
    id: "welcome",
    role: "assistant",
    content: "Hi! I’m your AI assistant for 3D design and electric circuits. Ask me anything!",
  }]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  const genAI = useMemo(() => new GoogleGenerativeAI("AIzaSyBSIiHcS020i_CnJSmVRsnWYxnyhh1fsF0"), []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isOpen]);

  const sendMessage = async () => {
    const trimmed = input.trim();
    if (!trimmed || isLoading) return;
    const userMsg: ChatMessage = { id: crypto.randomUUID(), role: "user", content: trimmed };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsLoading(true);
    try {
      const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
      const context = "You are an expert assistant for 3D designs and electric circuits. Provide accurate, concise, and safe guidance. If a question is outside these topics, briefly answer if relevant or kindly steer back to 3D design or circuits.";
      const prompt = `${context}\n\nUser: ${trimmed}`;
      const result = await model.generateContent(prompt);
      const text = result.response.text();
      const botMsg: ChatMessage = { id: crypto.randomUUID(), role: "assistant", content: text || "I couldn't generate a response. Please try again." };
      setMessages((prev) => [...prev, botMsg]);
    } catch (err) {
      const botMsg: ChatMessage = { id: crypto.randomUUID(), role: "assistant", content: "Sorry, I ran into an issue answering that. Please try again." };
      setMessages((prev) => [...prev, botMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      void sendMessage();
    }
  };

  return (
    <>
      <button
        aria-label="Open AI chat"
        onClick={() => setIsOpen((v) => !v)}
        className="fixed bottom-5 right-5 z-50 inline-flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 glow-pulse bot-wiggle"
      >
        <div className="relative">
          <UserRound className="h-8 w-8" />
        </div>
      </button>

      {isOpen && (
        <Card className="fixed bottom-20 right-5 z-50 w-[90vw] max-w-sm border-border bg-background shadow-xl">
          <div className="flex items-center justify-between border-b px-4 py-3">
            <div className="text-sm font-medium">AI Assistant</div>
            <Button variant="ghost" size="sm" onClick={() => setIsOpen(false)}>
              Close
            </Button>
          </div>
          <div ref={scrollRef} className="max-h-80 overflow-y-auto p-4 space-y-3">
            {messages.map((m) => (
              <div key={m.id} className={m.role === "user" ? "text-right" : "text-left"}>
                <div className={("inline-block rounded-lg px-3 py-2 text-sm ") + (m.role === "user" ? "bg-primary text-primary-foreground" : "bg-muted text-foreground")}>
                  {m.content}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="text-left">
                <div className="inline-block rounded-lg bg-muted px-3 py-2 text-sm text-foreground/80">
                  Thinking...
                </div>
              </div>
            )}
          </div>
          <div className="border-t p-3">
            <div className="flex items-center gap-2">
              <Input
                placeholder="Ask about 3D designs or electric circuits"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
              />
              <Button size="icon" onClick={() => void sendMessage()} disabled={isLoading || !input.trim()}>
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </Card>
      )}
    </>
  );
}


