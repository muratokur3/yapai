"use client";

import { useState } from "react";
import { Send, Bot, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

export interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
}

export function ChatInterface({
  messages,
  isLoading,
  onSendMessage,
}: {
  messages: Message[];
  isLoading: boolean;
  onSendMessage: (content: string) => void;
}) {
  const [input, setInput] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;
    onSendMessage(input);
    setInput("");
  };

  return (
    <div className="flex h-full flex-col bg-gray-50 border-r border-gray-200">
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((m) => (
          <div
            key={m.id}
            className={cn(
              "flex w-full gap-3 text-sm",
              m.role === "user" ? "justify-end" : "justify-start"
            )}
          >
            {m.role === "assistant" && (
              <div className="flex h-8 w-8 shrink-0 select-none items-center justify-center rounded-md border bg-white shadow">
                <Bot className="h-4 w-4" />
              </div>
            )}
            <div
              className={cn(
                "rounded-lg px-4 py-2 max-w-[80%]",
                m.role === "user"
                  ? "bg-blue-600 text-white"
                  : "bg-white border text-gray-900 shadow-sm"
              )}
            >
              <p className="whitespace-pre-wrap">{m.content}</p>
            </div>
            {m.role === "user" && (
              <div className="flex h-8 w-8 shrink-0 select-none items-center justify-center rounded-md bg-blue-600 text-white shadow">
                <User className="h-4 w-4" />
              </div>
            )}
          </div>
        ))}
        {isLoading && (
          <div className="flex w-full gap-3 text-sm justify-start">
            <div className="flex h-8 w-8 shrink-0 select-none items-center justify-center rounded-md border bg-white shadow">
              <Bot className="h-4 w-4" />
            </div>
            <div className="rounded-lg px-4 py-2 bg-white border text-gray-500 shadow-sm flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-gray-400 animate-bounce" />
              <span className="w-1.5 h-1.5 rounded-full bg-gray-400 animate-bounce delay-75" />
              <span className="w-1.5 h-1.5 rounded-full bg-gray-400 animate-bounce delay-150" />
            </div>
          </div>
        )}
      </div>

      <div className="p-4 bg-white border-t">
        <form
          onSubmit={handleSubmit}
          className="flex w-full items-center space-x-2"
        >
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="AI E-Ticaret asistanına bir görev ver..."
            disabled={isLoading}
            className="flex-1"
          />
          <Button type="submit" size="icon" disabled={isLoading || !input.trim()}>
            <Send className="h-4 w-4" />
            <span className="sr-only">Gönder</span>
          </Button>
        </form>
      </div>
    </div>
  );
}
