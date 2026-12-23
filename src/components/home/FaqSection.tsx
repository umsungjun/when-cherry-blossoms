import { CircleHelp } from "lucide-react";

import { FaqItem } from "@/lib/data/faq";

interface Props {
  items: FaqItem[];
}

export function FaqSection({ items }: Props) {
  return (
    <section>
      <h2 className="text-text-primary mb-4 flex items-center gap-2 text-lg font-bold">
        <CircleHelp size={18} className="text-[#ff4da6]" />
        자주 묻는 질문
      </h2>
      <div className="space-y-3">
        {items.map(({ question, answer }) => (
          <div key={question} className="card p-5">
            <h3 className="text-text-primary text-sm font-bold">{question}</h3>
            <p className="text-text-secondary mt-1.5 text-sm leading-relaxed break-keep">
              {answer}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
