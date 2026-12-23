import { Bot } from "lucide-react";

import { AIChatPanel } from "@/components/chatbot/AIChatPanel";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "AI 버꼬 벚꽃 여행지 추천",
  description:
    "AI 버꼬가 현재 전국 벚꽃 개화 상황을 바탕으로 여행지를 추천해드려요.",
  path: "/chatbot",
});

export default function ChatbotPage() {
  return (
    <div
      className="mx-auto flex w-full max-w-3xl flex-col overflow-hidden px-6 py-6"
      style={{ height: "calc(100dvh - 3.5rem)" }}
    >
      <div className="mb-4">
        <h1 className="text-text-primary flex items-center gap-2 text-xl font-extrabold">
          <Bot size={22} className="text-[#ff4da6]" />
          AI 버꼬
        </h1>
        <p className="text-text-muted mt-0.5 text-xs">
          Gemma 4 31B · 현재 개화 현황 반영
        </p>
      </div>
      <div className="card flex min-h-0 flex-1 flex-col overflow-hidden">
        <AIChatPanel />
      </div>
    </div>
  );
}
