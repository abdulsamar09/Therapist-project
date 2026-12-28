import React, { useState, useRef, useEffect } from 'react';
import { Clock, Play, Send, Square } from 'lucide-react';
import { PRACTICE_ROOM_CONTENT } from '../../data/siteContent';
import { Button } from '../ui/Button';

export interface ChatMessage {
  id: string;
  sender: 'ai' | 'user';
  text: string;
}

const SAMPLE_FOLLOW_UP_PROMPTS = [
  'Thank you for sharing that. Looking at the situation you described, what feelings came up for you first, and how did you notice yourself responding? (Frontend interface preview — no live AI API connected.)',
  'Consider what alternative perspectives or behavioral options might exist in this situation beyond your initial response. Which part of this feels most useful to examine further? (Frontend interface preview — no live AI API connected.)',
];

export const ChatInterface: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome-1',
      sender: 'ai',
      text: PRACTICE_ROOM_CONTENT.welcomeMessage,
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const [replyIndex, setReplyIndex] = useState(0);
  const [sessionActive, setSessionActive] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = inputValue.trim();
    if (!trimmed || !sessionActive) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: trimmed,
    };

    const previewAiReply: ChatMessage = {
      id: `ai-${Date.now() + 1}`,
      sender: 'ai',
      text: SAMPLE_FOLLOW_UP_PROMPTS[replyIndex % SAMPLE_FOLLOW_UP_PROMPTS.length],
    };

    setMessages((prev) => [...prev, userMsg, previewAiReply]);
    setReplyIndex((prev) => prev + 1);
    setInputValue('');
  };

  return (
    <div className="flex flex-col rounded-lg border border-[#E7E6E1] bg-white shadow-sm overflow-hidden">
      {/* Top Practice Bar */}
      <div className="flex flex-col gap-4 border-b border-[#E7E6E1] bg-[#172B3A] px-5 py-4 text-white sm:flex-row sm:items-center sm:justify-between sm:px-7">
        <div>
          <h1 className="font-editorial text-xl sm:text-2xl tracking-[0.03em] text-white">
            {PRACTICE_ROOM_CONTENT.heading}
          </h1>
          <p className="text-xs text-white/75 mt-0.5">
            {PRACTICE_ROOM_CONTENT.subtitle}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div
            className="inline-flex items-center gap-2 rounded-md border border-white/20 bg-[#263D4C] px-3.5 py-2 text-xs sm:text-sm font-medium text-white"
            aria-label="Mocked remaining session minutes"
          >
            <Clock className="h-4 w-4 text-[#B99A62]" aria-hidden="true" />
            <span>{PRACTICE_ROOM_CONTENT.minutesRemainingLabel}</span>
          </div>

          {!sessionActive ? (
            <Button
              variant="gold"
              size="sm"
              onClick={() => setSessionActive(true)}
              className="!bg-[#D8C69E] !border-[#D8C69E] !text-[#172B3A] hover:!bg-[#E6D8B9]"
            >
              <Play className="h-4 w-4" aria-hidden="true" />
              <span>Start Practice</span>
            </Button>
          ) : (
            <Button
              variant="outline"
              size="sm"
              onClick={() => setSessionActive(false)}
              className="!border-white/30 !text-white hover:!bg-white/10 hover:!border-white"
            >
              <Square className="h-3.5 w-3.5" aria-hidden="true" />
              <span>End Practice</span>
            </Button>
          )}
        </div>
      </div>

      {/* Conversation Area */}
      <div
        className="flex-1 space-y-5 overflow-y-auto bg-[#FAF9F6]/60 p-5 sm:p-8 min-h-[380px] max-h-[520px]"
        role="log"
        aria-live="polite"
        aria-label="Educational practice conversation"
      >
        {messages.map((msg) => {
          const isAi = msg.sender === 'ai';
          return (
            <div
              key={msg.id}
              className={`flex ${isAi ? 'justify-start' : 'justify-end'}`}
            >
              <div
                className={`max-w-[88%] sm:max-w-[75%] rounded-lg px-5 py-4 text-sm sm:text-base leading-relaxed ${
                  isAi
                    ? 'border border-[#E7E6E1] bg-white text-[#252B30]'
                    : 'bg-[#172B3A] text-white'
                }`}
              >
                <span
                  className={`block text-[11px] font-semibold uppercase tracking-[0.12em] mb-1.5 ${
                    isAi ? 'text-[#68747C]' : 'text-[#B99A62]'
                  }`}
                >
                  {isAi ? 'Psychology101' : 'You'}
                </span>
                <p>{msg.text}</p>
              </div>
            </div>
          );
        })}
        <div ref={messagesEndRef} />
      </div>

      {/* Message Input Area */}
      <form
        onSubmit={handleSubmit}
        className="border-t border-[#E7E6E1] bg-white p-4 sm:p-6"
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
          <div className="flex-1">
            <label htmlFor="practice-input" className="sr-only">
              Enter your response or reflection
            </label>
            <textarea
              id="practice-input"
              rows={2}
              value={inputValue}
              disabled={!sessionActive}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSubmit(e);
                }
              }}
              placeholder={sessionActive ? "Write what you would like to explore..." : "Start a practice session to begin..."}
              className="w-full resize-none rounded-md border border-[#E7E6E1] bg-[#FAF9F6] px-4 py-3 text-sm sm:text-base text-[#252B30] placeholder:text-[#68747C]/70 focus:border-[#172B3A] focus:bg-white focus:outline-none"
            />
          </div>

          <Button
            type="submit"
            variant="primary"
            size="lg"
            disabled={!inputValue.trim() || !sessionActive}
            className="sm:self-stretch"
          >
            <span>Send</span>
            <Send className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>

        <p className="mt-3 text-xs text-[#68747C]">
          {sessionActive ? PRACTICE_ROOM_CONTENT.disclaimer : 'Start Practice to begin this temporary, in-session conversation. Messages are not saved.'}
        </p>
      </form>
    </div>
  );
};
