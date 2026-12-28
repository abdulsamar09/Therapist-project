import React, { useEffect, useRef, useState } from 'react';
import {
  AudioLines,
  Clock3,
  MessageSquare,
  Mic,
  Play,
  RefreshCw,
  Send,
  Square,
  UserRound,
} from 'lucide-react';
import {
  DashboardBrainEmblem,
  DemoBannerLeaves,
  WelcomeBannerArtwork,
} from './DashboardArtwork';

type PracticeMode = 'chat' | 'voice';

interface PracticeMessage {
  id: string;
  sender: 'ai' | 'user';
  text: string;
  time: string;
}

const INITIAL_MESSAGES: PracticeMessage[] = [
  {
    id: 'msg-1',
    sender: 'ai',
    text: 'Welcome to Psychology101. What would you like to explore today?',
    time: '10:24 AM',
  },
  {
    id: 'msg-2',
    sender: 'user',
    text: 'I would like to understand how I respond to stressful situations.',
    time: '10:25 AM',
  },
  {
    id: 'msg-3',
    sender: 'ai',
    text: 'We can explore some everyday patterns and different ways of responding. What situations would you like to discuss?',
    time: '10:26 AM',
  },
];

const FOLLOW_UP_REPLIES = [
  'Thank you for sharing that. Looking at what tends to happen in that moment, what thoughts or physical cues do you notice first before you react?',
  'That is a helpful observation. If you pause for a moment and view the situation from a slightly wider angle, what alternative behavioral responses might be open to you?',
  'Exploring how we frame a difficult moment often reveals options we had not previously considered. Which part of this feels most useful to examine next?',
];

const LEFT_WAVE_HEIGHTS = [14, 24, 34, 18, 46, 30, 52, 26, 18];
const RIGHT_WAVE_HEIGHTS = [18, 26, 52, 30, 46, 18, 34, 24, 14];

function formatCurrentTime(): string {
  return new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
}

export const PracticeRoomView: React.FC = () => {
  const [activeMode, setActiveMode] = useState<PracticeMode>('voice');
  const [practiceActive, setPracticeActive] = useState(false);
  const [voiceActive, setVoiceActive] = useState(false);
  const [messages, setMessages] = useState<PracticeMessage[]>(INITIAL_MESSAGES);
  const [inputValue, setInputValue] = useState('');
  const [replyIndex, setReplyIndex] = useState(0);
  const chatScrollRef = useRef<HTMLDivElement | null>(null);
  const chatInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (chatScrollRef.current) {
      chatScrollRef.current.scrollTop = chatScrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = inputValue.trim();
    if (!trimmed) return;

    const now = formatCurrentTime();
    const userMsg: PracticeMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: trimmed,
      time: now,
    };

    const aiMsg: PracticeMessage = {
      id: `ai-${Date.now() + 1}`,
      sender: 'ai',
      text: FOLLOW_UP_REPLIES[replyIndex % FOLLOW_UP_REPLIES.length],
      time: now,
    };

    setMessages((prev) => [...prev, userMsg, aiMsg]);
    setReplyIndex((prev) => prev + 1);
    setInputValue('');
    setPracticeActive(true);
    setActiveMode('chat');
  };

  const handleStartPractice = () => {
    setPracticeActive(true);
    if (activeMode === 'voice') {
      setVoiceActive(true);
    } else {
      chatInputRef.current?.focus();
    }
  };

  const handleEndPractice = () => {
    setPracticeActive(false);
    setVoiceActive(false);
  };

  const handleSwitchMode = () => {
    const nextMode: PracticeMode = activeMode === 'chat' ? 'voice' : 'chat';
    setActiveMode(nextMode);
    if (nextMode === 'chat') {
      setVoiceActive(false);
    }
  };

  const handleStartVoice = () => {
    setActiveMode('voice');
    setPracticeActive(true);
    setVoiceActive(true);
  };

  const handleEndVoice = () => {
    setVoiceActive(false);
  };

  return (
    <div className="space-y-5">
      {/* 1. Editorial Hero Header Banner */}
      <section className="relative overflow-hidden rounded-xl border border-[#E5E1D7] bg-[#FAF8F2] px-7 py-6 shadow-[0_4px_20px_rgba(23,43,58,0.03)] sm:px-9 sm:py-7">
        <div className="pointer-events-none absolute inset-y-0 right-0 w-[56%] max-w-[460px] opacity-90 sm:opacity-100">
          <WelcomeBannerArtwork className="h-full w-full" />
        </div>

        <div
          className="pointer-events-none absolute right-8 top-1/2 hidden -translate-y-1/2 text-[#8F9F89]/85 md:flex lg:right-12"
          aria-hidden="true"
        >
          <DashboardBrainEmblem className="h-28 w-28" strokeWidth={1.5} />
        </div>

        <div className="relative z-10 max-w-[560px]">
          <h2 className="font-editorial text-[34px] leading-[1.08] tracking-[-0.015em] text-[#172B3A] sm:text-[42px]">
            AI Practice Room
          </h2>
          <p className="mt-2 text-[14px] leading-relaxed text-[#4C555C] sm:text-[14.5px]">
            Explore your thoughts, feelings and behavioral options through an interactive
            educational experience.
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#D3DCCE] bg-[#E5ECE1] px-4 py-1.5 text-[13px] font-semibold text-[#172B3A]">
              <Clock3 size={15} strokeWidth={2} className="text-[#4F6550]" />
              <span>30 Minutes Remaining</span>
            </span>

            {practiceActive && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D9CFAF] bg-[#F5EFE0] px-3.5 py-1.5 text-[11.5px] font-semibold text-[#7A6130]">
                <span className="h-2 w-2 animate-pulse rounded-full bg-[#688864]" />
                Session Active
              </span>
            )}
          </div>
        </div>
      </section>

      {/* 2. Segmented Mode Toggle (Voice First / Chat Second) */}
      <div className="w-full">
        <div
          role="tablist"
          aria-label="Practice interaction mode"
          className="grid grid-cols-2 overflow-hidden rounded-xl border border-[#C9C4B8] bg-[#FDFCF9] p-1 shadow-[0_3px_14px_rgba(23,43,58,0.035)]"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeMode === 'voice'}
            onClick={() => setActiveMode('voice')}
            className={`flex flex-col items-center justify-center rounded-lg px-4 py-2.5 text-center transition-all duration-200 cursor-pointer ${
              activeMode === 'voice'
                ? 'bg-[#172B3A] text-white shadow-xs'
                : 'text-[#172B3A] hover:bg-[#F3F0E7]'
            }`}
          >
            <span className="inline-flex items-center gap-2 font-editorial text-[16px] leading-tight">
              <Mic
                size={15}
                strokeWidth={2}
                className={activeMode === 'voice' ? 'text-[#DCE5D7]' : 'text-[#172B3A]'}
              />
              <span>Voice</span>
            </span>
            <span
              className={`mt-0.5 text-[11.5px] ${
                activeMode === 'voice' ? 'text-white/75' : 'text-[#5C676E]'
              }`}
            >
              Talk naturally with your AI assistant.
            </span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeMode === 'chat'}
            onClick={() => {
              setActiveMode('chat');
              setVoiceActive(false);
            }}
            className={`flex flex-col items-center justify-center rounded-lg px-4 py-2.5 text-center transition-all duration-200 cursor-pointer ${
              activeMode === 'chat'
                ? 'bg-[#172B3A] text-white shadow-xs'
                : 'text-[#172B3A] hover:bg-[#F3F0E7]'
            }`}
          >
            <span className="inline-flex items-center gap-2 font-editorial text-[16px] leading-tight">
              <MessageSquare
                size={15}
                strokeWidth={2}
                className={activeMode === 'chat' ? 'text-[#DCE5D7]' : 'text-[#172B3A]'}
              />
              <span>Chat</span>
            </span>
            <span
              className={`mt-0.5 text-[11.5px] ${
                activeMode === 'chat' ? 'text-white/75' : 'text-[#5C676E]'
              }`}
            >
              Communicate through text.
            </span>
          </button>
        </div>
      </div>

      {/* 3. Active Mode Workspace (Full Width — Voice by default, Chat when selected) */}
      <section className="w-full">
        {activeMode === 'voice' ? (
          /* FULL-WIDTH VOICE MODE */
          <article
            role="tabpanel"
            aria-label="Voice Mode"
            className="relative flex w-full flex-col overflow-hidden rounded-xl border border-[#E5E1D7] bg-[#FDFCF9] shadow-[0_6px_22px_rgba(23,43,58,0.04)]"
          >
            {/* Card Header Bar */}
            <div className="flex items-center justify-between bg-[#172B3A] px-5 py-3.5 text-white sm:px-6">
              <div className="flex items-center gap-2.5">
                <Mic size={16} strokeWidth={2} className="text-[#DCE5D7]" />
                <h3 className="font-editorial text-[17px] tracking-[0.01em] text-white">
                  Voice Mode
                </h3>
              </div>
              <div className="flex items-center gap-2 border-l border-white/20 pl-3.5 text-[12.5px] font-medium text-white/90">
                <Clock3 size={14} strokeWidth={2} className="text-[#D8C69E]" />
                <span>30 Minutes</span>
              </div>
            </div>

            {/* Voice Stage Body */}
            <div className="relative flex flex-1 flex-col items-center justify-between px-6 py-10 text-center sm:py-12 bg-[radial-gradient(ellipse_at_bottom,rgba(234,228,214,0.45)_0%,rgba(253,252,249,0)_70%)]">
              <div
                className="pointer-events-none absolute -bottom-10 -left-10 h-40 w-40 rounded-full bg-[#DCE4D8]/30 blur-2xl"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute -bottom-10 -right-10 h-40 w-40 rounded-full bg-[#EFE6D2]/40 blur-2xl"
                aria-hidden="true"
              />

              <div className="relative z-10">
                <h3 className="font-editorial text-[26px] leading-tight text-[#172B3A] sm:text-[30px]">
                  Talk with Your AI Assistant
                </h3>
                <p className="mt-2 text-[14px] text-[#556066]">
                  Start a voice conversation and explore your thoughts naturally.
                </p>
              </div>

              {/* Acoustic Waveform + Concentric Mic Emblem */}
              <div className="relative z-10 my-8 flex items-center justify-center gap-4 sm:gap-7">
                <div className="flex h-16 items-center gap-[5px]" aria-hidden="true">
                  {LEFT_WAVE_HEIGHTS.map((height, idx) => (
                    <span
                      key={`l-${idx}`}
                      style={{
                        height: `${height}px`,
                        animationDelay: `${idx * 90}ms`,
                      }}
                      className={`w-[3.5px] rounded-full transition-colors duration-300 ${
                        voiceActive
                          ? 'p101-wave-bar bg-[#6F866D]'
                          : 'bg-[#BCC6B8]'
                      }`}
                    />
                  ))}
                </div>

                <button
                  type="button"
                  onClick={voiceActive ? handleEndVoice : handleStartVoice}
                  aria-label={voiceActive ? 'Stop voice conversation' : 'Start voice conversation'}
                  className="group relative flex h-28 w-28 items-center justify-center rounded-full cursor-pointer focus-visible:outline-2 focus-visible:outline-[#172B3A]"
                >
                  <span
                    className={`absolute inset-0 rounded-full border-2 transition-all duration-500 ${
                      voiceActive
                        ? 'scale-110 border-[#94A58E]/70 bg-[#DCE5D8]/60 animate-pulse'
                        : 'border-[#DCE3D7] bg-[#EAEFE6]/75 group-hover:scale-105'
                    }`}
                  />
                  <span className="absolute inset-2.5 rounded-full bg-[#C8D4C2]/65" />
                  <span className="relative flex h-18 w-18 items-center justify-center rounded-full bg-[#172B3A] text-white shadow-[0_8px_22px_rgba(23,43,58,0.28)] transition-transform duration-200 group-hover:scale-105">
                    <Mic size={28} strokeWidth={1.9} />
                  </span>
                </button>

                <div className="flex h-16 items-center gap-[5px]" aria-hidden="true">
                  {RIGHT_WAVE_HEIGHTS.map((height, idx) => (
                    <span
                      key={`r-${idx}`}
                      style={{
                        height: `${height}px`,
                        animationDelay: `${(RIGHT_WAVE_HEIGHTS.length - idx) * 90}ms`,
                      }}
                      className={`w-[3.5px] rounded-full transition-colors duration-300 ${
                        voiceActive
                          ? 'p101-wave-bar bg-[#6F866D]'
                          : 'bg-[#BCC6B8]'
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="relative z-10 flex w-full max-w-[320px] flex-col gap-2.5 sm:max-w-[420px] sm:flex-row sm:justify-center">
                <button
                  type="button"
                  onClick={handleStartVoice}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#172B3A] px-6 py-3 text-[13px] font-semibold text-white shadow-xs transition-colors hover:bg-[#233D51] cursor-pointer"
                >
                  <Play size={13} fill="currentColor" />
                  <span>{voiceActive ? 'Voice Active' : 'Start Voice Conversation'}</span>
                </button>

                <button
                  type="button"
                  onClick={handleEndVoice}
                  className={`inline-flex items-center justify-center gap-2 rounded-full border px-6 py-3 text-[13px] font-semibold transition-colors cursor-pointer ${
                    voiceActive
                      ? 'border-[#172B3A] bg-white text-[#172B3A] hover:bg-[#F5F2EA]'
                      : 'border-[#7E8A90]/60 bg-white text-[#172B3A] hover:border-[#172B3A] hover:bg-[#F7F5EE]'
                  }`}
                >
                  <Square size={12} fill="currentColor" />
                  <span>End Conversation</span>
                </button>
              </div>

              {/* Subtle Voice Status Footer */}
              <div className="relative z-10 mt-6 flex flex-wrap items-center justify-center gap-4 text-[12.5px] font-medium text-[#5A656B]">
                <span className="inline-flex items-center gap-1.5">
                  <span
                    className={`h-2.5 w-2.5 rounded-full ${
                      voiceActive ? 'animate-pulse bg-[#5A8659]' : 'bg-[#8D9F88]'
                    }`}
                  />
                  <span>{voiceActive ? 'Listening...' : 'Ready to listen'}</span>
                </span>
                <span className="h-3.5 w-px bg-[#DDD8CB]" aria-hidden="true" />
                <span className="inline-flex items-center gap-1.5">
                  <AudioLines size={14} className="text-[#788878]" />
                  <span>Speak naturally</span>
                </span>
              </div>
            </div>
          </article>
        ) : (
          /* FULL-WIDTH CHAT MODE */
          <article
            role="tabpanel"
            aria-label="Chat Mode"
            className="flex w-full flex-col overflow-hidden rounded-xl border border-[#E5E1D7] bg-[#FDFCF9] shadow-[0_6px_22px_rgba(23,43,58,0.04)]"
          >
            {/* Card Header Bar */}
            <div className="flex items-center justify-between bg-[#172B3A] px-5 py-3.5 text-white sm:px-6">
              <div className="flex items-center gap-2.5">
                <MessageSquare size={16} strokeWidth={2} className="text-[#DCE5D7]" />
                <h3 className="font-editorial text-[17px] tracking-[0.01em] text-white">
                  Chat Mode
                </h3>
              </div>
              <div className="flex items-center gap-2 border-l border-white/20 pl-3.5 text-[12.5px] font-medium text-white/90">
                <Clock3 size={14} strokeWidth={2} className="text-[#D8C69E]" />
                <span>30 Minutes</span>
              </div>
            </div>

            {/* Conversation Messages */}
            <div
              ref={chatScrollRef}
              role="log"
              aria-live="polite"
              aria-label="AI Practice Room chat conversation"
              className="flex-1 space-y-4 overflow-y-auto px-5 py-6 min-h-[340px] max-h-[430px] bg-gradient-to-b from-[#FDFCF9] to-[#FAF8F2]/60 sm:px-7"
            >
              {messages.map((msg) => {
                const isAi = msg.sender === 'ai';
                return (
                  <div
                    key={msg.id}
                    className={`flex items-start gap-3 ${isAi ? 'justify-start' : 'justify-end'}`}
                  >
                    {isAi && (
                      <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#172B3A] text-[#E6EDE2] shadow-xs">
                        <DashboardBrainEmblem className="h-6 w-6" strokeWidth={1.7} />
                      </span>
                    )}

                    <div className={`max-w-[82%] sm:max-w-[68%] ${isAi ? '' : 'text-right'}`}>
                      <div
                        className={`rounded-2xl px-4 py-3 text-[14px] leading-relaxed ${
                          isAi
                            ? 'rounded-tl-sm border border-[#E6E3DA] bg-[#ECECE2] text-[#172B3A]'
                            : 'rounded-tr-sm border border-[#D4DDE6] bg-[#DDE4EE] text-[#172B3A] text-left'
                        }`}
                      >
                        {msg.text}
                      </div>
                      <p
                        className={`mt-1 text-[10.5px] font-medium text-[#7C868C] ${
                          isAi ? 'pl-1 text-left' : 'pr-1 text-right'
                        }`}
                      >
                        {msg.time}
                      </p>
                    </div>

                    {!isAi && (
                      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#D8D4C9] bg-[#E8E6DC] text-[#667278]">
                        <UserRound size={15} strokeWidth={1.9} />
                      </span>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Message Input Bar */}
            <form
              onSubmit={handleSendMessage}
              className="border-t border-[#EAE6DC] bg-[#FAF8F3] px-4 py-4 sm:px-6"
            >
              <div className="flex items-center gap-2.5">
                <div className="relative flex-1">
                  <Send
                    size={15}
                    strokeWidth={1.9}
                    className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#6B767C]"
                  />
                  <input
                    ref={chatInputRef}
                    type="text"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    placeholder="Type your message..."
                    aria-label="Type your message"
                    className="w-full rounded-full border border-[#D9D4C8] bg-white py-3 pl-11 pr-4 text-[14px] text-[#172B3A] placeholder:text-[#7D878D] outline-none transition-colors focus:border-[#172B3A]"
                  />
                </div>

                <button
                  type="submit"
                  disabled={!inputValue.trim()}
                  className="inline-flex items-center gap-2 rounded-full bg-[#172B3A] px-6 py-3 text-[13.5px] font-semibold text-white shadow-xs transition-colors hover:bg-[#233D51] disabled:cursor-not-allowed disabled:opacity-45 cursor-pointer"
                >
                  <Send size={14} strokeWidth={2} />
                  <span>Send</span>
                </button>
              </div>
            </form>
          </article>
        )}
      </section>

      {/* 4. Bottom Session Control Bar */}
      <section className="flex flex-col gap-3 rounded-xl border border-[#E5E1D7] bg-[#FDFCF9] p-3.5 shadow-[0_3px_14px_rgba(23,43,58,0.025)] sm:flex-row sm:items-center sm:justify-between sm:px-5">
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleStartPractice}
            className="inline-flex items-center gap-2 rounded-full bg-[#172B3A] px-5 py-2.5 text-[13px] font-semibold text-white shadow-xs transition-colors hover:bg-[#233D51] cursor-pointer"
          >
            <Play size={13} fill="currentColor" />
            <span>Start Practice</span>
          </button>

          <button
            type="button"
            onClick={handleSwitchMode}
            className="inline-flex items-center gap-2 rounded-full border border-[#CFCAC0] bg-[#FAF8F2] px-5 py-2.5 text-[13px] font-semibold text-[#172B3A] transition-colors hover:border-[#172B3A] hover:bg-white cursor-pointer"
          >
            <RefreshCw size={14} strokeWidth={2} />
            <span>Switch Mode</span>
          </button>

          <button
            type="button"
            onClick={handleEndPractice}
            className="inline-flex items-center gap-2 rounded-full border border-[#CFCAC0] bg-[#FAF8F2] px-5 py-2.5 text-[13px] font-semibold text-[#172B3A] transition-colors hover:border-[#172B3A] hover:bg-white cursor-pointer"
          >
            <Square size={12} fill="currentColor" />
            <span>End Practice</span>
          </button>
        </div>

        <div className="flex items-center gap-3 sm:border-l sm:border-[#E2DDD1] sm:pl-5">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#D8E0D4] bg-[#E8EFE5] px-4 py-2 text-[13px] font-semibold text-[#172B3A]">
            <Clock3 size={15} strokeWidth={2} className="text-[#4F6550]" />
            <span>30 Minutes Remaining</span>
          </span>
        </div>
      </section>

      {/* 5. Bottom Educational Disclaimer Strip */}
      <section className="relative overflow-hidden rounded-xl border border-[#E5E1D7] bg-[#F7F4EB] px-5 py-4 sm:px-7">
        <div className="pointer-events-none absolute inset-y-0 right-0 hidden sm:block">
          <DemoBannerLeaves className="h-full w-32" />
        </div>

        <div className="relative z-10 flex items-center gap-4">
          <span
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#D9AF56] text-[15px] font-bold text-white shadow-xs"
            aria-hidden="true"
          >
            !
          </span>
          <span className="h-6 w-px bg-[#DAD4C6]" aria-hidden="true" />
          <p className="font-editorial italic text-[15.5px] leading-snug text-[#172B3A] sm:text-[16.5px]">
            This platform is an AI-assisted psychoeducational resource. It is not a substitute for
            professional mental health care.
          </p>
        </div>
      </section>
    </div>
  );
};
