"use client";

import { useState } from "react";
import { ChatInterface, Message } from "@/components/chat/ChatInterface";
import { ActionDashboard, DashboardAction } from "@/components/dashboard/ActionDashboard";

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "assistant",
      content: "Merhaba! Ben AI E-Ticaret Asistanınızım. Satışlarınızı artırmak ve operasyonlarınızı otomatikleştirmek için buradayım.\n\nÖrnek komutlar:\n- 'Yeni ürünümü ekle. Mavi Oversize Sweatshirt, 350 TL, stok 45.'\n- 'Bu ürün için stüdyo kalitesinde bir görsel oluştur.'\n- 'Mavi Sweatshirt stoklarını 10 yap.'\n- 'Google'daki son 5 yıldızlı yorumlara teşekkür et.'",
    },
  ]);
  const [actions, setActions] = useState<DashboardAction[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const handleSendMessage = async (content: string) => {
    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content,
    };

    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          messages: [...messages, userMessage],
        }),
      });

      if (!response.ok) {
        throw new Error("API request failed");
      }

      const data = await response.json();

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: data.content,
      };

      setMessages((prev) => [...prev, assistantMessage]);

      if (data.actions && data.actions.length > 0) {
        setActions((prev) => [...data.actions, ...prev]);
      }
    } catch (error) {
      console.error("Failed to send message:", error);
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: "Üzgünüm, bir hata oluştu. Lütfen tekrar deneyin.",
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex h-screen w-full bg-white overflow-hidden text-gray-900 font-sans">
      <div className="w-1/2 h-full relative z-10">
        <ChatInterface
          messages={messages}
          isLoading={isLoading}
          onSendMessage={handleSendMessage}
        />
      </div>
      <div className="w-1/2 h-full relative z-10 border-l border-gray-200 bg-gray-50/50">
        <ActionDashboard actions={actions} />
      </div>
    </div>
  );
}
