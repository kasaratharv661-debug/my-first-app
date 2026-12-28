import { useEffect, useRef, useState, type FormEvent } from 'react';
import { MessageCircle, Send, Sparkles, X } from 'lucide-react';
import { formatINR } from '../data/catalog';
import type { ChatMessage, Product } from '../types/store';

interface StylistWidgetProps {
  isOpen: boolean;
  messages: ChatMessage[];
  products: Product[];
  onToggle: () => void;
  onSendMessage: (text: string) => void;
  onQuickView: (id: string) => void;
}

const QUICK_PROMPTS = [
  'COD Available?',
  'Wedding Saree',
  'Shipping Info',
  'Book Private Viewing',
];

export function StylistWidget({
  isOpen,
  messages,
  products,
  onToggle,
  onSendMessage,
  onQuickView,
}: StylistWidgetProps) {
  const [input, setInput] = useState('');
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      endRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [isOpen, messages]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;
    setInput('');
    onSendMessage(trimmed);
  };

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3">
      {isOpen && (
        <div
          role="dialog"
          aria-label="Vastra Stylist Concierge"
          className="animate-modal-in w-[calc(100vw-2.5rem)] max-w-sm bg-surface-card border border-outline-variant rounded-sm shadow-2xl overflow-hidden flex flex-col"
        >
          <header className="bg-primary text-on-primary px-4 py-3.5 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <Sparkles className="w-4 h-4 text-accent" strokeWidth={1.75} aria-hidden="true" />
              <div>
                <p className="font-headline text-lg font-semibold leading-none">Vastra Stylist</p>
                <p className="text-[11px] text-accent mt-0.5">Balaghat Boutique Concierge</p>
              </div>
            </div>
            <button
              type="button"
              onClick={onToggle}
              aria-label="Close stylist drawer"
              className="p-1 text-on-primary hover:text-accent transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </header>

          <div className="p-4 h-64 overflow-y-auto flex flex-col gap-3 bg-surface">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col gap-2 max-w-[88%] ${
                  msg.sender === 'user' ? 'self-end items-end' : 'self-start items-start'
                }`}
              >
                <div
                  className={`rounded-sm px-3 py-2 text-xs leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-primary text-on-primary'
                      : 'bg-surface-card border border-outline-variant text-on-surface'
                  }`}
                >
                  {msg.text}
                </div>

                {msg.recommendedProductIds && msg.recommendedProductIds.length > 0 && (
                  <div className="flex flex-col gap-1.5 w-full">
                    {msg.recommendedProductIds.map((pid) => {
                      const prod = products.find((p) => p.id === pid);
                      if (!prod) return null;
                      return (
                        <button
                          key={prod.id}
                          type="button"
                          onClick={() => onQuickView(prod.id)}
                          className="text-left bg-surface-card border border-outline-variant hover:border-accent rounded-sm px-3 py-2 transition-colors flex items-center justify-between gap-2"
                        >
                          <span className="font-headline text-sm font-semibold text-on-surface truncate">
                            {prod.name}
                          </span>
                          <span className="text-xs font-medium text-primary tabular-nums shrink-0">
                            {formatINR(prod.price)}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            ))}
            <div ref={endRef} />
          </div>

          <div className="px-3 py-2 bg-surface-container-low border-t border-outline-variant flex flex-wrap gap-1.5">
            {QUICK_PROMPTS.map((prompt) => (
              <button
                key={prompt}
                type="button"
                onClick={() => onSendMessage(prompt)}
                className="px-2.5 py-1 bg-surface-card border border-outline-variant rounded-sm text-[11px] font-medium text-on-surface hover:border-primary hover:text-primary transition-colors"
              >
                {prompt}
              </button>
            ))}
          </div>

          <form
            onSubmit={handleSubmit}
            className="p-2.5 bg-surface-card border-t border-outline-variant flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about sarees, sizing, delivery..."
              className="flex-1 px-3 py-2 bg-surface border border-outline-variant rounded-sm text-xs focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
            />
            <button
              type="submit"
              aria-label="Send message"
              className="p-2 bg-primary text-on-primary rounded-sm hover:bg-primary-hover transition-colors"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      )}

      <button
        type="button"
        onClick={onToggle}
        className="inline-flex items-center gap-2 px-4 py-2.5 bg-primary text-on-primary border border-accent rounded-full shadow-lg hover:bg-primary-hover transition-colors text-xs font-medium whitespace-nowrap"
      >
        <MessageCircle className="w-4 h-4 text-accent" strokeWidth={1.75} aria-hidden="true" />
        <span>{isOpen ? 'Hide Stylist' : 'Ask Vastra Stylist'}</span>
      </button>
    </div>
  );
}
