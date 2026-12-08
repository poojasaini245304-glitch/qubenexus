import { FormEvent, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  ArrowRight,
  Bot,
  CheckCircle2,
  ExternalLink,
  Loader2,
  MessageSquare,
  RotateCcw,
  Send,
  Sparkles,
  X
} from 'lucide-react';
import {
  AssistantActionLink,
  AssistantIntentId,
  AssistantReply,
  buildPricingReply,
  getReplyByIntent,
  QUICK_ACTIONS,
  resolveAssistantIntent
} from './assistantKnowledge';
import { leadService } from '../../services/leadService';
import { ApiError } from '../../services/apiClient';
import { isValidEmail, isValidMobile } from '../../utils/validation';
import { analyticsService } from '../../services/analyticsService';
import { focusContactEnquiryForm } from '../../utils/navigation';

interface ChatMessage {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  bullets?: string[];
  links?: AssistantActionLink[];
  showDemoForm?: boolean;
}

const INITIAL_MESSAGE: ChatMessage = {
  id: 'welcome-1',
  sender: 'bot',
  text: 'Hi! Welcome to QubeNexus & Menza Assistant. Pick a topic below or type your question about Menza POS, live pricing, features, or demo booking.',
  links: [
    { label: 'Explore Menza', to: '/products/menza' },
    { label: 'Book Free Demo', triggerIntent: 'book_demo' }
  ]
};

export function ChatAssistantWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_MESSAGE]);
  const [inputText, setInputText] = useState('');
  const [loadingPricing, setLoadingPricing] = useState(false);

  // Inline demo request state
  const [demoSubmittedRef, setDemoSubmittedRef] = useState<string | null>(null);
  const [demoName, setDemoName] = useState('');
  const [demoMobile, setDemoMobile] = useState('');
  const [demoEmail, setDemoEmail] = useState('');
  const [demoRestaurant, setDemoRestaurant] = useState('');
  const [demoCity, setDemoCity] = useState('');
  const [demoConsent, setDemoConsent] = useState(true);
  const [demoError, setDemoError] = useState<string | null>(null);
  const [demoSubmitting, setDemoSubmitting] = useState(false);

  const listEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) {
      listEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, open, demoSubmittedRef]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  const appendBotReply = (reply: AssistantReply) => {
    setMessages((prev) => [
      ...prev,
      {
        id: `bot-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        sender: 'bot',
        text: reply.text,
        bullets: reply.bullets,
        links: reply.links,
        showDemoForm: reply.openDemoForm
      }
    ]);
  };

  const runIntent = async (intentId: AssistantIntentId, userLabel?: string) => {
    if (userLabel) {
      setMessages((prev) => [
        ...prev,
        { id: `usr-${Date.now()}`, sender: 'user', text: userLabel }
      ]);
    }

    analyticsService.track('chat_intent', { intent: intentId });

    if (intentId === 'menza_pricing') {
      setLoadingPricing(true);
      try {
        const res = await leadService.fetchPublicMenzaPlans();
        if (res.success && Array.isArray(res.plans) && res.plans.length > 0) {
          appendBotReply(buildPricingReply(res.plans, false));
        } else {
          appendBotReply(buildPricingReply(undefined, true));
        }
      } catch {
        appendBotReply(buildPricingReply(undefined, true));
      } finally {
        setLoadingPricing(false);
      }
      return;
    }

    if (intentId === 'book_demo') {
      setDemoError(null);
    }

    appendBotReply(getReplyByIntent(intentId));
  };

  const handleSendText = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = inputText.trim();
    if (!trimmed) return;

    setInputText('');
    const matchedIntent = resolveAssistantIntent(trimmed);
    void runIntent(matchedIntent, trimmed);
  };

  const handleToggleOpen = () => {
    setOpen((prev) => {
      const next = !prev;
      if (next) analyticsService.track('chat_widget_open');
      return next;
    });
  };

  const handleReset = () => {
    setMessages([INITIAL_MESSAGE]);
    setDemoSubmittedRef(null);
    setDemoError(null);
  };

  const handleInlineDemoSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (demoSubmitting) return;
    setDemoError(null);

    if (!demoName.trim() || demoName.trim().length < 2) {
      setDemoError('Please enter your full name.');
      return;
    }
    if (!isValidMobile(demoMobile)) {
      setDemoError('Please enter a valid 10-digit Indian or international mobile number.');
      return;
    }
    if (demoEmail.trim() && !isValidEmail(demoEmail)) {
      setDemoError('Please enter a valid email address.');
      return;
    }
    if (!demoRestaurant.trim() || demoRestaurant.trim().length < 2) {
      setDemoError('Please enter your restaurant name.');
      return;
    }
    if (!demoCity.trim() || demoCity.trim().length < 2) {
      setDemoError('Please enter your city.');
      return;
    }
    if (!demoConsent) {
      setDemoError('Please confirm Privacy Policy consent to submit.');
      return;
    }

    setDemoSubmitting(true);
    try {
      const res = await leadService.submitMenzaDemo({
        fullName: demoName.trim(),
        mobileNumber: demoMobile.trim(),
        email: demoEmail.trim() ? demoEmail.trim() : null,
        restaurantName: demoRestaurant.trim(),
        city: demoCity.trim(),
        businessType: 'Restaurant',
        outletCount: '1',
        productInterests: ['POS & Billing', 'QR Ordering'],
        additionalRequirements: 'Submitted via Website Assistant Chat',
        privacyConsent: true,
        website: ''
      });

      setDemoSubmittedRef(res.leadReferenceNo);
      analyticsService.track('chat_demo_submitted', { is_duplicate: res.isDuplicate });
      appendBotReply({
        intentId: 'book_demo',
        text: `${res.message} Your reference number is ${res.leadReferenceNo}.`,
        links: [{ label: 'Explore Menza Features', to: '/products/menza/features' }]
      });
    } catch (err) {
      setDemoError(
        err instanceof ApiError
          ? err.message
          : 'Unable to submit right now. Please try the full demo page or call us directly.'
      );
    } finally {
      setDemoSubmitting(false);
    }
  };

  return (
    <div className="fixed bottom-20 right-4 md:bottom-6 md:right-6 z-50 flex flex-col items-end gap-3">
      {open && (
        <section
          aria-label="QubeNexus & Menza Assistant"
          className="w-[calc(100vw-2rem)] sm:w-[395px] h-[540px] max-h-[calc(100vh-8rem)] bg-[#0B1628] rounded-2xl border border-white/15 shadow-[0_28px_64px_-12px_rgba(2,6,14,0.72)] flex flex-col overflow-hidden text-white"
        >
          {/* Chat Header */}
          <div className="qn-dark-hero px-4 py-3.5 text-white flex items-center justify-between border-b border-white/10 shrink-0">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#3989DA] to-[#19A58A] flex items-center justify-center qn-icon-3d shrink-0">
                <Bot className="w-4 h-4 text-white" />
              </div>
              <div>
                <div className="font-heading font-bold text-sm leading-tight">QubeNexus Assistant</div>
                <div className="flex items-center gap-1.5 text-[11px] text-[#4FD1B5] mt-0.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#4FD1B5] animate-pulse" />
                  <span>Instant Guide &amp; Demo Desk</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={handleReset}
                title="Reset conversation"
                aria-label="Reset conversation"
                className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                title="Close assistant"
                aria-label="Close assistant"
                className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Messages Stream */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3.5 bg-[#070E1B]">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-xs sm:text-[13px] leading-relaxed shadow-xs ${
                    msg.sender === 'user'
                      ? 'bg-gradient-to-br from-[#3989DA] to-[#2563EB] text-white rounded-br-sm'
                      : 'bg-[#10203B] border border-white/12 text-slate-100 rounded-bl-sm'
                  }`}
                >
                  <p>{msg.text}</p>

                  {msg.bullets && msg.bullets.length > 0 && (
                    <ul className="mt-2 space-y-1.5 pt-2 border-t border-white/12">
                      {msg.bullets.map((b) => (
                        <li key={b} className="flex items-start gap-1.5 text-xs text-slate-200">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#4FD1B5] shrink-0 mt-0.5" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {msg.links && msg.links.length > 0 && (
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {msg.links.map((lk) => {
                        if (lk.triggerIntent) {
                          return (
                            <button
                              key={lk.label}
                              type="button"
                              onClick={() => void runIntent(lk.triggerIntent!, lk.label)}
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#19A58A]/20 text-[#4FD1B5] hover:bg-[#19A58A]/30 border border-[#19A58A]/30 text-[11px] font-semibold cursor-pointer"
                            >
                              <span>{lk.label}</span>
                              <ArrowRight className="w-3 h-3" />
                            </button>
                          );
                        }
                        if (lk.externalHref) {
                          return (
                            <a
                              key={lk.label}
                              href={lk.externalHref}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#3989DA]/20 text-sky-300 hover:bg-[#3989DA]/30 border border-[#3989DA]/30 text-[11px] font-semibold"
                            >
                              <span>{lk.label}</span>
                              <ExternalLink className="w-3 h-3" />
                            </a>
                          );
                        }
                        return (
                          <Link
                            key={lk.label}
                            to={lk.to || '/'}
                            onClick={() => {
                              setOpen(false);
                              if ((lk.to || '/') === '/contact' && window.location.pathname === '/contact') {
                                focusContactEnquiryForm();
                              }
                            }}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/10 text-white hover:bg-white/18 border border-white/15 text-[11px] font-semibold"
                          >
                            <span>{lk.label}</span>
                            <ArrowRight className="w-3 h-3" />
                          </Link>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* Inline Demo Request Form Card */}
                {msg.showDemoForm && !demoSubmittedRef && (
                  <form
                    onSubmit={handleInlineDemoSubmit}
                    noValidate
                    className="mt-2 w-full bg-[#10203B] border border-white/15 rounded-xl p-3.5 space-y-2.5 shadow-sm"
                  >
                    {demoError && (
                      <div className="bg-red-500/15 border border-red-400/40 rounded-lg p-2 text-[11px] text-red-200 flex items-start gap-1.5">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                        <span>{demoError}</span>
                      </div>
                    )}

                    <input
                      type="text"
                      placeholder="Full Name *"
                      value={demoName}
                      onChange={(e) => setDemoName(e.target.value)}
                      className="qn-input text-xs py-2"
                    />
                    <input
                      type="tel"
                      placeholder="Mobile Number (+91...) *"
                      value={demoMobile}
                      onChange={(e) => setDemoMobile(e.target.value)}
                      className="qn-input text-xs py-2"
                    />
                    <input
                      type="email"
                      placeholder="Email (optional)"
                      value={demoEmail}
                      onChange={(e) => setDemoEmail(e.target.value)}
                      className="qn-input text-xs py-2"
                    />
                    <div className="grid grid-cols-2 gap-2">
                      <input
                        type="text"
                        placeholder="Restaurant Name *"
                        value={demoRestaurant}
                        onChange={(e) => setDemoRestaurant(e.target.value)}
                        className="qn-input text-xs py-2"
                      />
                      <input
                        type="text"
                        placeholder="City *"
                        value={demoCity}
                        onChange={(e) => setDemoCity(e.target.value)}
                        className="qn-input text-xs py-2"
                      />
                    </div>
                    <label className="flex items-start gap-2 text-[11px] text-slate-300 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={demoConsent}
                        onChange={(e) => setDemoConsent(e.target.checked)}
                        className="mt-0.5"
                      />
                      <span>
                        I agree to the{' '}
                        <Link to="/privacy-policy" onClick={() => setOpen(false)} className="text-sky-300 underline">
                          Privacy Policy
                        </Link>
                        .
                      </span>
                    </label>
                    <button
                      type="submit"
                      disabled={demoSubmitting}
                      className="qn-btn-teal w-full text-xs py-2.5"
                    >
                      {demoSubmitting ? (
                        <>
                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                          <span>Saving Request...</span>
                        </>
                      ) : (
                        <span>Submit Demo Request</span>
                      )}
                    </button>
                  </form>
                )}
              </div>
            ))}

            {loadingPricing && (
              <div className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-[#10203B] border border-white/12 text-xs text-slate-300">
                <Loader2 className="w-3.5 h-3.5 animate-spin text-[#4FD1B5]" />
                <span>Checking live plans...</span>
              </div>
            )}
            <div ref={listEndRef} />
          </div>

          {/* Quick Chips Bar */}
          <div className="px-3 py-2 bg-[#0B1628] border-t border-white/10 flex items-center gap-1.5 overflow-x-auto shrink-0">
            {QUICK_ACTIONS.map((action) => (
              <button
                key={action.id}
                type="button"
                onClick={() => void runIntent(action.id, action.label)}
                className="shrink-0 px-2.5 py-1 rounded-full bg-white/8 border border-white/15 hover:border-[#4FD1B5] hover:text-white text-[11px] font-semibold text-slate-200 transition-colors cursor-pointer"
              >
                {action.label}
              </button>
            ))}
          </div>

          {/* Input Bar */}
          <form onSubmit={handleSendText} className="p-2.5 bg-[#0B1628] border-t border-white/10 flex items-center gap-2 shrink-0">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Ask about pricing, POS, QR, hours..."
              className="flex-1 text-xs sm:text-sm px-3 py-2 rounded-lg bg-[#070E1B] border border-white/15 text-white placeholder:text-slate-400 focus:outline-none focus:border-[#3989DA]"
            />
            <button
              type="submit"
              aria-label="Send message"
              className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#3989DA] to-[#19A58A] text-white flex items-center justify-center shadow-sm hover:brightness-105 cursor-pointer shrink-0"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </section>
      )}

      {/* Floating 3D Launcher Button */}
      <button
        type="button"
        onClick={handleToggleOpen}
        aria-expanded={open}
        aria-label={open ? 'Close QubeNexus Assistant' : 'Open QubeNexus Assistant'}
        className="group inline-flex items-center gap-2.5 px-4 py-3 rounded-full bg-gradient-to-r from-[#101D32] via-[#183B63] to-[#19A58A] text-white shadow-[0_14px_34px_-6px_rgba(16,29,50,0.45)] border border-white/20 hover:-translate-y-0.5 transition-all cursor-pointer"
      >
        <span className="w-7 h-7 rounded-full bg-white/15 flex items-center justify-center">
          {open ? <X className="w-4 h-4" /> : <MessageSquare className="w-4 h-4 text-[#4FD1B5]" />}
        </span>
        <span className="font-heading font-bold text-xs sm:text-sm pr-1 flex items-center gap-1.5">
          <span>{open ? 'Close Chat' : 'Ask Assistant'}</span>
          {!open && <Sparkles className="w-3.5 h-3.5 text-[#4FD1B5]" />}
        </span>
      </button>
    </div>
  );
}
