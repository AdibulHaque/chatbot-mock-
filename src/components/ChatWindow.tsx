import React, { useState, useEffect, useRef } from 'react';
import { 
  ChatMessage, 
  JourneyType, 
  Order, 
  SupportCase, 
  HowToGuide, 
  AgentAccessMetrics, 
  ConversationOutcome,
  CustomerReview 
} from '../types';
import { MOCK_ORDERS, MOCK_CASES, HOW_TO_GUIDES, MOCK_STORE_PRODUCTS } from '../data/mockData';
import { ChatHeader } from './ChatHeader';
import { ChatHomeView } from './ChatHomeView';
import { CartoAvatar } from './CartoAvatar';
import { CartoTypingIndicator } from './CartoTypingIndicator';
import { OrderSelectionCard } from './OrderSelectionCard';
import { OrderStatusTimeline } from './OrderStatusTimeline';
import { RefundTimeline } from './RefundTimeline';
import { HowToGuideCard } from './HowToGuideCard';
import { CaseCard } from './CaseCard';
import { LiveAgentView } from './LiveAgentView';
import { RatingReviewModal } from './RatingReviewModal';
import { MyOrdersModal } from './MyOrdersModal';
import { MyReturnsModal } from './MyReturnsModal';
import { MyCasesModal } from './MyCasesModal';
import { TrackPackageModal } from './TrackPackageModal';
import { PaymentSupportView } from './PaymentSupportView';
import { ReturnRefundView } from './ReturnRefundView';
import { AccountSupportView } from './AccountSupportView';
import { OtherServicesView } from './OtherServicesView';
import { UnresolvedOptionsView } from './UnresolvedOptionsView';
import { 
  Send, 
  Sparkles, 
  RotateCcw, 
  Headphones, 
  CheckCircle2, 
  AlertTriangle, 
  ShieldCheck, 
  ThumbsUp, 
  ArrowRight,
  Info,
  Clock,
  XCircle,
  Ban,
  Package,
  X,
  Check,
  FileText,
  Paperclip,
  Mic,
  PlusCircle,
  Tag,
  Copy,
  ExternalLink,
  ChevronRight
} from 'lucide-react';

interface ChatWindowProps {
  isOpen: boolean;
  onClose: () => void;
  onMinimize: () => void;
  isAgentOnline: boolean;
  onOutcomeChange?: (outcome: ConversationOutcome) => void;
  onScoreChange?: (metrics: AgentAccessMetrics) => void;
  overrideJourney?: JourneyType | null;
  onResetOverride?: () => void;
}

export const ChatWindow: React.FC<ChatWindowProps> = ({
  isOpen,
  onClose,
  onMinimize,
  isAgentOnline,
  onOutcomeChange,
  onScoreChange,
  overrideJourney,
  onResetOverride,
}) => {
  const [chatId] = useState(`CHAT-${new Date().toISOString().slice(0, 10).replace(/-/g, '')}-00${Math.floor(1000 + Math.random() * 9000)}`);
  const [currentJourney, setCurrentJourney] = useState<JourneyType>('home');
  const [journeyHistory, setJourneyHistory] = useState<JourneyType[]>(['home']);
  const [selectedOrder, setSelectedOrder] = useState<Order>(MOCK_ORDERS[0]);
  const [ordersList, setOrdersList] = useState<Order[]>(MOCK_ORDERS);
  const [casesList, setCasesList] = useState<SupportCase[]>(MOCK_CASES);
  const [activeCase, setActiveCase] = useState<SupportCase | null>(null);
  const [activeGuide, setActiveGuide] = useState<HowToGuide>(HOW_TO_GUIDES[0]);
  
  // Cancellation state
  const [selectedCancelReason, setSelectedCancelReason] = useState<string>('Changed my mind / No longer needed');
  
  // Agent Access Score Engine
  const [agentMetrics, setAgentMetrics] = useState<AgentAccessMetrics>({
    score: 0,
    unresolvedAttempts: 0,
    troubleshootingStepsCount: 0,
    agentKeywordHits: 0,
    isEligible: false,
    scoreReasons: [],
  });

  const [conversationOutcome, setConversationOutcome] = useState<ConversationOutcome>('ACTIVE');
  const [inputVal, setInputVal] = useState('');
  const [isBotTyping, setIsBotTyping] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [micActive, setMicActive] = useState(false);
  
  // Modals state for Review & Separate Popups (My Orders, My Returns, My Cases, Track Package)
  const [showRatingModal, setShowRatingModal] = useState(false);
  const [showOrdersModal, setShowOrdersModal] = useState(false);
  const [showReturnsModal, setShowReturnsModal] = useState(false);
  const [showCasesModal, setShowCasesModal] = useState(false);
  const [showTrackModal, setShowTrackModal] = useState(false);
  const [showInlineTimeline, setShowInlineTimeline] = useState(false);

  const scrollRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const formatCurrentTime = () => {
    const d = new Date();
    let hours = d.getHours();
    const minutes = d.getMinutes();
    const ampm = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12;
    hours = hours ? hours : 12;
    const strMinutes = minutes < 10 ? '0' + minutes : minutes;
    const strHours = hours < 10 ? '0' + hours : hours;
    return `${strHours}:${strMinutes} ${ampm}`;
  };

  const handleRequestClose = () => {
    setShowRatingModal(true);
  };

  // Sync metrics to parent
  useEffect(() => {
    if (onScoreChange) onScoreChange(agentMetrics);
  }, [agentMetrics, onScoreChange]);

  useEffect(() => {
    if (onOutcomeChange) onOutcomeChange(conversationOutcome);
  }, [conversationOutcome, onOutcomeChange]);

  // Auto-scroll
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isBotTyping, currentJourney]);

  // Handle external Flow trigger from stakeholder toolbar
  useEffect(() => {
    if (overrideJourney) {
      handleNavigateToJourney(overrideJourney);
      if (onResetOverride) onResetOverride();
    }
  }, [overrideJourney]);

  const addScore = (points: number, reason: string) => {
    setAgentMetrics((prev) => {
      const newScore = Math.min(10, prev.score + points);
      const isEligible = newScore >= 4;
      const reasons = [...prev.scoreReasons, `${reason} (+${points})`];
      return {
        ...prev,
        score: newScore,
        isEligible,
        scoreReasons: reasons,
      };
    });
  };

  const handleNavigateToJourney = (journey: JourneyType) => {
    setCurrentJourney(journey);
    setJourneyHistory((prev) => [...prev, journey]);
  };

  const handleGoBack = () => {
    if (journeyHistory.length > 1) {
      const newHist = [...journeyHistory];
      newHist.pop();
      const prevJourney = newHist[newHist.length - 1];
      setJourneyHistory(newHist);
      setCurrentJourney(prevJourney);
    } else {
      setCurrentJourney('home');
    }
  };

  const resetChat = () => {
    setCurrentJourney('home');
    setJourneyHistory(['home']);
    setConversationOutcome('ACTIVE');
    setAgentMetrics({
      score: 0,
      unresolvedAttempts: 0,
      troubleshootingStepsCount: 0,
      agentKeywordHits: 0,
      isEligible: false,
      scoreReasons: [],
    });
    setMessages([]);
  };

  // Helper to add interactive user message + bot response
  const triggerUserAction = (text: string, onBotReply: () => void) => {
    const userMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      sender: 'user',
      text,
      timestamp: formatCurrentTime(),
    };
    setMessages((prev) => [...prev, userMsg]);
    setIsBotTyping(true);

    setTimeout(() => {
      setIsBotTyping(false);
      onBotReply();
    }, 600);
  };

  // 1. ORDER RELATED: Order Selected
  const handleSelectOrder = (order: Order) => {
    setSelectedOrder(order);
    handleNavigateToJourney('delivery');
  };

  // 1b. CANCEL ORDER: Process Cancellation
  const handleConfirmCancelOrder = () => {
    if (!selectedOrder) return;
    const updatedOrder: Order = {
      ...selectedOrder,
      status: 'Cancelled',
      statusBadge: 'Cancelled',
      statusDescription: `Order cancelled on request: ${selectedCancelReason}`,
      subMessage: `Refund of ৳${selectedOrder.totalAmount.toLocaleString()} initiated to ${selectedOrder.paymentMethod}`,
      refundAmount: selectedOrder.totalAmount,
      refundMethod: selectedOrder.paymentMethod,
      refundExpectedDays: '24-48 business hours',
    };
    setSelectedOrder(updatedOrder);
    setOrdersList((prev) => prev.map((o) => (o.id === updatedOrder.id ? updatedOrder : o)));
    handleNavigateToJourney('order_cancel_success');
  };

  // 2. Resolve issue -> BOT FCR
  const handleMarkResolved = () => {
    setConversationOutcome('BOT_FCR');
    setCurrentJourney('resolved_fcr');
  };

  // 3. Not Resolved -> Increment score & route to Unresolved Options Menu (Reference Unresolved 1.png & 2.png)
  const handleMarkUnresolved = (fromJourney?: JourneyType) => {
    setAgentMetrics((prev) => ({
      ...prev,
      unresolvedAttempts: prev.unresolvedAttempts + 1,
      troubleshootingStepsCount: prev.troubleshootingStepsCount + 1,
    }));
    addScore(2, 'Customer indicated issue not resolved');
    setCurrentJourney('unresolved_menu');
  };

  // 4. Create NFCR Support Case (Automated case creation)
  const handleCreateNFCRCase = (issueType: string, category: string) => {
    // Prevent duplicate case creation
    if (activeCase && activeCase.orderNumber === selectedOrder?.orderNumber && activeCase.issueType === issueType) {
      setCurrentJourney('case_created_nfcr');
      return;
    }

    const newCaseId = `NFCR-${Math.floor(700000 + Math.random() * 99999)}`;
    const newCase: SupportCase = {
      caseId: newCaseId,
      orderId: selectedOrder?.id || 'ord-ref-1',
      orderNumber: selectedOrder?.orderNumber || '26063061096461',
      issueType: issueType || 'Delivery Delay Escalation',
      category: category || 'Customer Support',
      createdAt: `${new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}, ${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`,
      status: 'Under Review',
      simpleStatus: 'Pending',
      statusMessage: 'Our support team is currently reviewing your case. We\'ll update you when there is progress.',
      agentMessage: `Priority logistics investigation initiated for Order #${selectedOrder?.orderNumber || '26063061096461'}. Dispatch coordinator is actively communicating with the local delivery hub.`,
      assignedTeam: 'Priority Customer Escalation Team',
      nextUpdateETA: 'Within 4 business hours',
      chatId: chatId,
      summary: `Automated self-service troubleshooting completed for Order #${selectedOrder?.orderNumber || '26063061096461'}. Handed off to backend queue.`,
    };

    setCasesList((prev) => [newCase, ...prev]);
    setActiveCase(newCase);
    setConversationOutcome('NFCR_CREATED');
    setCurrentJourney('case_created_nfcr');
  };

  // Handle Primary Suggested Options from Reference Image 1 & 2
  const handleSelectSuggestedOption = (optionText: string, journey?: JourneyType) => {
    if (journey) {
      triggerUserAction(optionText, () => {
        handleNavigateToJourney(journey);
      });
      return;
    }

    if (optionText === 'Warranty Claim') {
      triggerUserAction('Warranty Claim', () => {
        const botReply: ChatMessage = {
          id: `msg-${Date.now()}`,
          sender: 'bot',
          text: 'Cartup provides 1-Year Official Brand Warranty on electronics, accessories, and gadgets, along with a 7-Day Hassle-Free Replacement Guarantee. Please select the order you would like to claim warranty for, or view the policy details below.',
          timestamp: formatCurrentTime(),
        };
        setMessages((prev) => [...prev, botReply]);
      });
      return;
    }

    if (optionText === 'বাংলায় চ্যাট করুন') {
      triggerUserAction('বাংলায় চ্যাট করুন', () => {
        const botReply: ChatMessage = {
          id: `msg-${Date.now()}`,
          sender: 'bot',
          text: 'নমস্কার! কার্টো অ্যাসিস্ট্যান্টে স্বাগতম। আমি কীভাবে সাহায্য করতে পারি? আপনার অর্ডারের তথ্য জানতে বা যেকোনো সমস্যার দ্রুত সমাধানে নিচের অপশনগুলো থেকে বেছে নিন:',
          timestamp: formatCurrentTime(),
        };
        setMessages((prev) => [...prev, botReply]);
      });
      return;
    }

    if (optionText === 'Exciting Offers and Discounts') {
      triggerUserAction('Exciting Offers and Discounts', () => {
        const botReply: ChatMessage = {
          id: `msg-${Date.now()}`,
          sender: 'bot',
          text: 'Here are the current trending promo codes & discount vouchers active for your account:',
          timestamp: formatCurrentTime(),
        };
        setMessages((prev) => [...prev, botReply]);
      });
      return;
    }

    // Default trigger
    triggerUserAction(optionText, () => {
      handleNavigateToJourney('order_related');
    });
  };

  // Handle Free Text User Input with Keyword Detection
  const handleSendInput = () => {
    if (!inputVal.trim()) return;
    const text = inputVal.trim();
    const lower = text.toLowerCase();
    setInputVal('');

    // Check for live agent keywords
    const agentKeywords = ['agent', 'human', 'customer service', 'representative', 'talk to someone', 'talk to person', 'support person', 'help me please', 'complaint'];
    const matchedAgent = agentKeywords.some((k) => lower.includes(k));

    if (matchedAgent) {
      triggerUserAction(text, () => {
        setAgentMetrics((prev) => ({
          ...prev,
          agentKeywordHits: prev.agentKeywordHits + 1,
        }));
        addScore(4, `Customer typed agent keyword "${text}"`);
        
        if (isAgentOnline) {
          setCurrentJourney('live_agent_queue');
        } else {
          handleCreateNFCRCase('Agent Offline Escalation', 'Priority Routing');
        }
      });
      return;
    }

    if (lower.includes('order') || lower.includes('track') || lower.includes('status')) {
      triggerUserAction(text, () => {
        handleNavigateToJourney('order_related');
      });
      return;
    }

    if (lower.includes('pay') || lower.includes('bkash') || lower.includes('money') || lower.includes('deduct')) {
      triggerUserAction(text, () => {
        handleNavigateToJourney('payment_related');
      });
      return;
    }

    if (lower.includes('return') || lower.includes('refund')) {
      triggerUserAction(text, () => {
        handleNavigateToJourney('return_refund');
      });
      return;
    }

    if (lower.includes('cancel')) {
      triggerUserAction(text, () => {
        handleNavigateToJourney('order_cancel_flow');
      });
      return;
    }

    if (lower.includes('warranty')) {
      handleSelectSuggestedOption('Warranty Claim');
      return;
    }

    // Default conversational response
    triggerUserAction(text, () => {
      const botMsg: ChatMessage = {
        id: `msg-${Date.now()}`,
        sender: 'bot',
        text: `I'm checking that for you. Would you like to check your active orders or report a delivery issue with our team?`,
        timestamp: formatCurrentTime(),
      };
      setMessages((prev) => [...prev, botMsg]);
    });
  };

  const handleCopyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const handleMicClick = () => {
    setMicActive(true);
    setInputVal('Where is my order?');
    setTimeout(() => {
      setMicActive(false);
    }, 1200);
  };

  if (!isOpen) return null;

  const isInitialHome = currentJourney === 'home' && messages.length === 0;

  return (
    <div
      id="cartup-chatbot-panel"
      className="fixed bottom-0 sm:bottom-6 right-0 sm:right-6 w-full sm:w-[410px] h-[100dvh] sm:h-[660px] sm:max-h-[88vh] bg-[#F8FAFC] sm:rounded-3xl shadow-2xl border border-slate-200/90 flex flex-col z-50 overflow-hidden animate-in slide-in-from-bottom-6 duration-300 ring-1 ring-black/5"
    >
      {/* 1. Header (Reference Images 1, 2, 3) */}
      <ChatHeader
        chatId={chatId}
        canGoBack={currentJourney !== 'home' || messages.length > 0}
        onBack={() => {
          if (messages.length > 0 && currentJourney === 'home') {
            setMessages([]);
          } else {
            handleGoBack();
          }
        }}
        onMinimize={onMinimize}
        onClose={handleRequestClose}
        agentMetrics={agentMetrics}
        onReset={resetChat}
        isLiveChat={currentJourney === 'live_agent_chat'}
      />

      {/* 2. Main Conversation / Journey Area */}
      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-4 bg-[#F8FAFC] text-xs space-y-4"
      >
        {/* ========================================================
            INITIAL WELCOME SCREEN (Reference Images 1 & 2)
        ======================================================== */}
        {isInitialHome && (
          <ChatHomeView
            onSelectCategory={(cat) => handleNavigateToJourney(cat)}
            onQuickHelpAction={(action) => {
              if (action === 'my_orders' || action === 'track_order') {
                setShowOrdersModal(true);
              } else if (action === 'my_returns' || action === 'return_refund') {
                setShowReturnsModal(true);
              } else if (action === 'my_cases') {
                setShowCasesModal(true);
              } else if (action === 'how_to_faq') {
                handleNavigateToJourney('how_to_faq');
              }
            }}
            onOpenOfferDetails={() => {
              handleSelectSuggestedOption('Exciting Offers and Discounts');
            }}
            onSelectOption={handleSelectSuggestedOption}
          />
        )}

        {/* ========================================================
            DYNAMIC CONVERSATION MESSAGES (Reference Image 2 & 3)
        ======================================================== */}
        {messages.length > 0 && (
          <div className="space-y-4">
            {/* Always show initial bot greeting at start of thread */}
            <div className="flex items-start gap-3 text-left">
              <CartoAvatar size="md" className="mt-0.5" />
              <div className="space-y-1 text-slate-900 leading-snug">
                <p className="text-[13px] font-semibold text-slate-900">
                  Hi! I&apos;m Carto, here to assist you.
                </p>
                <p className="text-[13px] text-slate-700">
                  Please choose one of the following options or describe your issue.
                </p>
              </div>
            </div>

            {/* Conversation Bubbles */}
            {messages.map((msg) => {
              const isUser = msg.sender === 'user';

              if (isUser) {
                return (
                  <div key={msg.id} className="flex flex-col items-end text-right space-y-1">
                    {/* User Magenta Pill Bubble (Reference Image 3) */}
                    <div className="bg-[rgb(176,0,98)] text-white font-semibold text-xs py-2.5 px-4 rounded-2xl rounded-tr-xs shadow-2xs max-w-[85%] text-left">
                      {msg.text}
                    </div>
                    {/* Timestamp */}
                    <span className="text-[10px] text-slate-400 pr-1">
                      {msg.timestamp}
                    </span>
                  </div>
                );
              }

              // Bot message response
              return (
                <div key={msg.id} className="space-y-2 text-left animate-in fade-in duration-200">
                  <div className="flex items-start gap-3">
                    <CartoAvatar size="md" className="mt-0.5" />
                    <div className="bg-white rounded-2xl rounded-tl-xs p-3.5 border border-slate-200/80 shadow-2xs text-slate-800 max-w-[90%] space-y-1.5">
                      <p className="text-xs text-slate-800 leading-relaxed">
                        {msg.text}
                      </p>
                    </div>
                  </div>

                  {/* Contextual actions for specific replies */}
                  {msg.text?.includes('Warranty') && (
                    <div className="pl-10 space-y-2">
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          onClick={() => setShowOrdersModal(true)}
                          className="p-2.5 bg-white hover:bg-pink-50 border border-slate-200 rounded-xl text-left font-bold text-xs text-slate-800 flex items-center justify-between shadow-2xs cursor-pointer"
                        >
                          <span>Select Order for Claim</span>
                          <ChevronRight className="w-3.5 h-3.5 text-[rgb(236,0,140)]" />
                        </button>
                        <button
                          onClick={() => {
                            setActiveGuide(HOW_TO_GUIDES[2]); // Return/Warranty guide
                            handleNavigateToJourney('how_to_detail');
                          }}
                          className="p-2.5 bg-white hover:bg-cyan-50 border border-slate-200 rounded-xl text-left font-bold text-xs text-slate-800 flex items-center justify-between shadow-2xs cursor-pointer"
                        >
                          <span>Warranty Policy FAQ</span>
                          <ChevronRight className="w-3.5 h-3.5 text-[rgb(0,172,212)]" />
                        </button>
                      </div>

                      <button
                        onClick={() => handleCreateNFCRCase('Warranty Claim Support', 'Warranty Support')}
                        className="w-full py-2 bg-[rgb(236,0,140)] hover:bg-[#d4007d] text-white rounded-xl font-bold text-xs shadow-2xs cursor-pointer"
                      >
                        Submit Warranty Claim Ticket
                      </button>
                    </div>
                  )}

                  {msg.text?.includes('নমস্কার') && (
                    <div className="pl-10 space-y-1.5">
                      <button
                        onClick={() => setShowOrdersModal(true)}
                        className="w-full p-2.5 bg-white hover:bg-slate-50 border border-slate-200 rounded-xl font-bold text-xs text-slate-800 flex items-center justify-between cursor-pointer"
                      >
                        <span>📦 আমার অর্ডারসমূহ দেখুন (My Orders)</span>
                        <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
                      </button>
                      <button
                        onClick={() => setShowReturnsModal(true)}
                        className="w-full p-2.5 bg-white hover:bg-slate-50 border border-slate-200 rounded-xl font-bold text-xs text-slate-800 flex items-center justify-between cursor-pointer"
                      >
                        <span>🔄 রিটার্ন ও রিফান্ডের স্থিতি (Returns)</span>
                        <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
                      </button>
                      <button
                        onClick={() => handleNavigateToJourney('something_wrong_delivery')}
                        className="w-full p-2.5 bg-white hover:bg-slate-50 border border-slate-200 rounded-xl font-bold text-xs text-slate-800 flex items-center justify-between cursor-pointer"
                      >
                        <span>🚚 ডেলিভারি সমস্যা রিপোর্ট করুন</span>
                        <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
                      </button>
                    </div>
                  )}

                  {msg.text?.includes('trending promo') && (
                    <div className="pl-10 space-y-2">
                      <div className="p-3 bg-gradient-to-r from-pink-50 to-cyan-50 border border-pink-200 rounded-2xl space-y-2">
                        <div className="flex items-center justify-between">
                          <div>
                            <span className="font-extrabold text-[rgb(236,0,140)] text-sm">EID500</span>
                            <span className="text-[11px] text-slate-600 block">৳500 OFF on orders above ৳3,000</span>
                          </div>
                          <button
                            onClick={() => handleCopyCode('EID500')}
                            className="px-2.5 py-1 bg-white border border-pink-200 rounded-lg text-xs font-bold text-[rgb(236,0,140)] flex items-center gap-1 shadow-2xs cursor-pointer"
                          >
                            {copiedCode === 'EID500' ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                            {copiedCode === 'EID500' ? 'Copied' : 'Copy'}
                          </button>
                        </div>

                        <div className="flex items-center justify-between pt-1 border-t border-pink-100">
                          <div>
                            <span className="font-extrabold text-[rgb(0,172,212)] text-sm">WELCOME100</span>
                            <span className="text-[11px] text-slate-600 block">৳100 OFF on your first Cartup order</span>
                          </div>
                          <button
                            onClick={() => handleCopyCode('WELCOME100')}
                            className="px-2.5 py-1 bg-white border border-cyan-200 rounded-lg text-xs font-bold text-[rgb(0,172,212)] flex items-center gap-1 shadow-2xs cursor-pointer"
                          >
                            {copiedCode === 'WELCOME100' ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                            {copiedCode === 'WELCOME100' ? 'Copied' : 'Copy'}
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}

            {/* Carto Thinking/Typing Indicator (Reference Image 3) */}
            {isBotTyping && (
              <div className="pl-1">
                <CartoTypingIndicator />
              </div>
            )}
          </div>
        )}

        {/* ========================================================
            JOURNEY: ORDER RELATED (Select Order)
        ======================================================== */}
        {currentJourney === 'order_related' && (
          <div className="space-y-3 animate-in fade-in duration-200 text-left">
            <div className="flex items-start gap-3">
              <CartoAvatar size="md" className="mt-0.5" />
              <div className="bg-white rounded-2xl rounded-tl-xs p-3.5 border border-slate-200/90 shadow-2xs text-slate-800 w-full">
                <p className="font-bold text-slate-900 text-xs">
                  Please select the order you need help with.
                </p>
                <p className="text-[11px] text-slate-500 mt-0.5">
                  Showing your recent active and completed orders.
                </p>
              </div>
            </div>

            <div className="pl-10 space-y-2.5">
              <button
                id="btn-open-orders-modal-hero"
                onClick={() => setShowOrdersModal(true)}
                className="w-full py-2.5 px-3 bg-pink-50 hover:bg-pink-100/80 text-[rgb(236,0,140)] border border-pink-200 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 transition-all shadow-2xs cursor-pointer"
              >
                <Package className="w-3.5 h-3.5" />
                Select Order to Check (Pop-up)
              </button>

              <OrderSelectionCard
                orders={ordersList}
                onSelectOrder={handleSelectOrder}
              />
            </div>
          </div>
        )}

        {/* ========================================================
            JOURNEY: DYNAMIC ORDER STATUS / DETAILS (Reference: Order selected.png & Order Track 1.png)
        ======================================================== */}
        {currentJourney === 'delivery' && selectedOrder && (
          <div className="space-y-3 animate-in fade-in duration-200 text-left">
            {/* 1. Bot prompt: Select order to check status */}
            <div className="flex items-center gap-2 text-[#00828a] font-bold text-xs pl-0.5">
              <CartoAvatar size="sm" />
              <span>Select order to check status</span>
            </div>

            {/* 2. Order Card with Magenta outline border matching Reference Image */}
            <div className="bg-white rounded-2xl p-3.5 border-2 border-[rgb(236,0,140)] shadow-2xs space-y-2">
              <div className="flex items-center justify-between pb-1.5 border-b border-slate-100">
                <span className="font-bold text-[#1e3a8a] text-xs font-mono">
                  Order No: #{selectedOrder.orderNumber}
                </span>
                <div className="flex flex-col items-end gap-1">
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-600 border border-emerald-100">
                    {selectedOrder.paymentStatus === 'Successful' ? 'Paid' : selectedOrder.paymentStatus}
                  </span>
                  <span className="text-[9px] font-bold px-1.5 py-0.2 rounded-sm bg-pink-50 text-[rgb(236,0,140)]">
                    {selectedOrder.status}
                  </span>
                </div>
              </div>

              {/* Product Info */}
              <div className="flex items-center gap-3 pt-1">
                <img
                  src={selectedOrder.items[0]?.image || 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=150'}
                  alt={selectedOrder.items[0]?.name}
                  className="w-14 h-14 rounded-xl object-cover border border-slate-200 shrink-0 bg-slate-50"
                  referrerPolicy="no-referrer"
                />
                <div className="flex-1 min-w-0">
                  <h4 className="text-xs font-semibold text-slate-900 leading-snug line-clamp-2">
                    {selectedOrder.items[0]?.name}
                  </h4>
                  <div className="flex items-center justify-between mt-1">
                    <span className="px-2 py-0.5 bg-slate-100 rounded-md text-[10px] font-medium text-slate-700">
                      {selectedOrder.items[0]?.variant || 'Standard'}
                    </span>
                    <span className="font-bold text-xs text-slate-900">
                      {selectedOrder.items[0]?.quantity || 1} x  ৳ {selectedOrder.items[0]?.price?.toLocaleString() || selectedOrder.totalAmount?.toLocaleString()}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* 3. Bot Status Response Bubble with ETA and Track this package button */}
            <div className="flex items-start gap-3">
              <CartoAvatar size="md" className="mt-0.5" />
              <div className="space-y-1.5 text-slate-900">
                <p className="text-xs font-bold text-slate-900">
                  Status: <span className="text-slate-950 font-extrabold">{selectedOrder.status}</span>
                </p>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Your order has been collected by us from the seller and is on the way.
                </p>
                <p className="text-xs text-slate-700">
                  ETA is <strong className="text-slate-900">{selectedOrder.expectedDate}</strong>
                </p>

                {/* Track this package toggle button */}
                <div className="pt-1 flex items-center gap-2">
                  <button
                    id="btn-track-this-package"
                    onClick={() => setShowInlineTimeline(!showInlineTimeline)}
                    className="py-1.5 px-3 bg-[#d8f6ff] hover:bg-[#c6f0fc] text-[#00828a] font-bold text-xs rounded-xl flex items-center gap-1.5 transition-colors cursor-pointer border border-[#bfe9f7]/60"
                  >
                    <span>Track this package</span>
                    <span className="text-[10px]">{showInlineTimeline ? '▲' : '▼'}</span>
                  </button>

                  <button
                    onClick={() => setShowTrackModal(true)}
                    className="py-1.5 px-2 text-[11px] text-[#00acc1] hover:underline font-semibold cursor-pointer"
                  >
                    Logistics Sheet &gt;
                  </button>
                </div>
              </div>
            </div>

            {/* 4. Horizontal Milestone Timeline (Matches Order Track 2.png) */}
            {showInlineTimeline && (
              <div className="pl-10 animate-in fade-in duration-150">
                <OrderStatusTimeline
                  status={selectedOrder.status}
                  expectedDate={selectedOrder.expectedDate}
                  hubLocation={selectedOrder.deliveryHub}
                  onOpenDetailedTrack={() => setShowTrackModal(true)}
                />
              </div>
            )}

            {/* 5. Order Action Buttons */}
            <div className="pl-10 space-y-2.5">
              <div className="grid grid-cols-2 gap-2">
                {selectedOrder.status !== 'Cancelled' ? (
                  <button
                    id="btn-cancel-order"
                    onClick={() => handleNavigateToJourney('order_cancel_flow')}
                    className="py-2.5 px-3 bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 transition-all shadow-2xs cursor-pointer active:scale-98"
                  >
                    <XCircle className="w-3.5 h-3.5 text-rose-600" />
                    Cancel Order
                  </button>
                ) : (
                  <div className="py-2.5 px-3 bg-slate-100 text-slate-500 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 border border-gray-200">
                    <Ban className="w-3.5 h-3.5 text-slate-400" />
                    Order Cancelled
                  </div>
                )}
                <button
                  id="btn-something-wrong"
                  onClick={() => handleNavigateToJourney('something_wrong_delivery')}
                  className="py-2.5 px-3 bg-pink-50 hover:bg-pink-100 text-[rgb(236,0,140)] border border-pink-200 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 transition-all shadow-2xs cursor-pointer active:scale-98"
                >
                  <AlertTriangle className="w-3.5 h-3.5 text-[rgb(236,0,140)]" />
                  Delivery Issue
                </button>
              </div>

              {/* 6. Is your issue resolved? (Matches issue_resolved_prompt.png) */}
              <div className="bg-white p-3.5 rounded-2xl border border-slate-200/90 shadow-2xs space-y-2.5">
                <p className="font-bold text-slate-900 text-xs">
                  Is your issue resolved?
                </p>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    id="btn-resolved-yes"
                    onClick={handleMarkResolved}
                    className="py-2 bg-[#00acc1] hover:bg-[#0097a7] active:scale-98 text-white rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 shadow-2xs transition-all cursor-pointer"
                  >
                    <ThumbsUp className="w-3.5 h-3.5" />
                    Yes
                  </button>
                  <button
                    id="btn-resolved-no"
                    onClick={() => handleMarkUnresolved('delivery')}
                    className="py-2 bg-white hover:bg-slate-50 active:scale-98 text-slate-700 border border-slate-300 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                  >
                    <span>👎 No</span>
                  </button>
                </div>
              </div>

              {/* 7. Quick Action Pills below prompt (Matches issue_resolved_prompt.png) */}
              <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pt-1 select-none">
                <button
                  id="btn-pill-ask-another"
                  onClick={() => setShowOrdersModal(true)}
                  className="px-3 py-1.5 bg-white hover:bg-[#d8f6ff] text-[#00828a] border border-[#00acc1] rounded-full text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer shrink-0"
                >
                  Ask about another order
                </button>
                <button
                  id="btn-pill-feedback"
                  onClick={() => setShowRatingModal(true)}
                  className="px-3 py-1.5 bg-white hover:bg-[#d8f6ff] text-[#00828a] border border-[#00acc1] rounded-full text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer shrink-0"
                >
                  Submit feedback
                </button>
                <button
                  id="btn-pill-live-chat"
                  onClick={() => handleNavigateToJourney('live_agent_queue')}
                  className="px-3 py-1.5 bg-white hover:bg-[#d8f6ff] text-[#00828a] border border-[#00acc1] rounded-full text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer shrink-0"
                >
                  Start Live Chat
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ========================================================
            JOURNEY: ORDER CANCELLATION FLOW
        ======================================================== */}
        {currentJourney === 'order_cancel_flow' && selectedOrder && (
          <div className="space-y-3 animate-in fade-in duration-200 text-left">
            <div className="flex items-start gap-3">
              <CartoAvatar size="md" className="mt-0.5" />
              <div className="bg-white rounded-2xl rounded-tl-xs p-3.5 border border-gray-200 shadow-2xs text-slate-800 w-full space-y-1.5">
                <div className="flex items-center justify-between pb-2 border-b border-gray-100">
                  <span className="font-bold text-slate-900 text-xs">
                    Cancel Order #{selectedOrder.orderNumber}
                  </span>
                  <span className="text-[10px] font-bold text-rose-600 bg-rose-50 px-2 py-0.5 rounded-full border border-rose-100">
                    ৳{selectedOrder.totalAmount.toLocaleString()} Refund
                  </span>
                </div>
                <p className="text-xs font-semibold text-slate-800">
                  Please choose a reason for cancellation:
                </p>
                <p className="text-[11px] text-slate-500">
                  Your refund will be automatically credited to your original payment method.
                </p>
              </div>
            </div>

            <div className="pl-10 space-y-2.5">
              <div className="space-y-1.5">
                {[
                  'Changed my mind / No longer needed',
                  'Delivery time is too long / Delayed',
                  'Found a better price elsewhere',
                  'Ordered wrong item or variant by mistake',
                  'Duplicate order placed by mistake',
                  'Need to change shipping address or phone',
                  'Other reason',
                ].map((reason) => (
                  <button
                    key={reason}
                    type="button"
                    onClick={() => setSelectedCancelReason(reason)}
                    className={`w-full p-2.5 rounded-xl text-left text-xs font-medium transition-all flex items-center justify-between border cursor-pointer ${
                      selectedCancelReason === reason
                        ? 'bg-rose-50/90 border-rose-300 text-rose-900 font-bold shadow-2xs'
                        : 'bg-white hover:bg-slate-50 border-gray-200 text-slate-700'
                    }`}
                  >
                    <span>{reason}</span>
                    <span className={`w-4 h-4 rounded-full border flex items-center justify-center text-[10px] ${
                      selectedCancelReason === reason ? 'border-rose-600 bg-rose-600 text-white' : 'border-gray-300 bg-white'
                    }`}>
                      {selectedCancelReason === reason && '✓'}
                    </span>
                  </button>
                ))}
              </div>

              {/* 100% Refund Assurance */}
              <div className="p-3 bg-amber-50/80 border border-amber-200/80 rounded-xl text-[11px] text-amber-900 space-y-1">
                <span className="font-bold flex items-center gap-1.5 text-amber-900">
                  <ShieldCheck className="w-4 h-4 text-amber-700" />
                  100% Refund Assurance
                </span>
                <p className="text-amber-800 text-[10px] leading-relaxed">
                  A full refund of <strong>৳{selectedOrder.totalAmount.toLocaleString()}</strong> will be credited to your <strong>{selectedOrder.paymentMethod}</strong> account within 24-48 business hours.
                </p>
              </div>

              <div className="space-y-2 pt-1">
                <button
                  id="btn-confirm-cancel-order"
                  onClick={handleConfirmCancelOrder}
                  className="w-full py-2.5 bg-rose-600 hover:bg-rose-700 active:scale-98 text-white rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 shadow-xs transition-all cursor-pointer"
                >
                  <Ban className="w-3.5 h-3.5" />
                  Confirm Cancellation
                </button>
                <button
                  id="btn-cancel-go-back"
                  onClick={() => handleNavigateToJourney('delivery')}
                  className="w-full py-2 bg-white hover:bg-slate-50 text-slate-700 border border-gray-300 rounded-xl font-semibold text-xs transition-colors cursor-pointer"
                >
                  Keep Order & Go Back
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ========================================================
            JOURNEY: ORDER CANCELLED SUCCESS
        ======================================================== */}
        {currentJourney === 'order_cancel_success' && selectedOrder && (
          <div className="space-y-3 animate-in fade-in duration-200 text-left">
            <div className="flex items-start gap-3">
              <div className="w-7 h-7 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold text-xs shrink-0 shadow-xs mt-0.5">
                ✓
              </div>
              <div className="bg-white rounded-2xl rounded-tl-xs p-4 border border-emerald-200 shadow-2xs text-slate-800 space-y-2 w-full">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 font-bold text-[11px] border border-emerald-200">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Order Cancelled Successfully
                </div>
                <h4 className="text-sm font-bold text-slate-900">
                  Order #{selectedOrder.orderNumber} is now cancelled.
                </h4>
                <div className="bg-slate-50 p-2.5 rounded-xl border border-gray-200 text-xs space-y-1 text-slate-700">
                  <p><strong>Reason:</strong> {selectedCancelReason}</p>
                  <p><strong>Refund Amount:</strong> ৳{selectedOrder.totalAmount.toLocaleString()} ({selectedOrder.paymentMethod})</p>
                  <p className="text-[10px] text-slate-500">Refund processing initialized. An SMS notification has been sent.</p>
                </div>
              </div>
            </div>

            <div className="pl-10 space-y-2">
              <div className="grid grid-cols-2 gap-2">
                <button
                  id="btn-track-refund-popup"
                  onClick={() => setShowReturnsModal(true)}
                  className="py-2.5 px-3 bg-pink-50 hover:bg-pink-100 text-[rgb(236,0,140)] border border-pink-200 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 transition-all shadow-2xs cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Track Refund (Pop-up)
                </button>
                <button
                  id="btn-my-orders-popup"
                  onClick={() => setShowOrdersModal(true)}
                  className="py-2.5 px-3 bg-white hover:bg-slate-50 text-slate-700 border border-gray-300 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                >
                  <Package className="w-3.5 h-3.5 text-slate-500" />
                  My Orders (Pop-up)
                </button>
              </div>

              <div className="bg-white p-3 rounded-2xl border border-gray-200 shadow-2xs">
                <p className="font-bold text-slate-800 text-xs mb-2">
                  Is your issue resolved?
                </p>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    id="btn-cancel-resolved-yes"
                    onClick={handleMarkResolved}
                    className="py-2 bg-emerald-600 hover:bg-emerald-700 active:scale-98 text-white rounded-xl font-bold text-xs flex items-center justify-center gap-1 shadow-2xs transition-all cursor-pointer"
                  >
                    <ThumbsUp className="w-3.5 h-3.5" />
                    Yes, it&apos;s resolved
                  </button>
                  <button
                    id="btn-cancel-resolved-no"
                    onClick={() => handleMarkUnresolved('delivery')}
                    className="py-2 bg-white hover:bg-gray-50 active:scale-98 text-slate-700 border border-gray-300 rounded-xl font-bold text-xs transition-all cursor-pointer"
                  >
                    No, I still need help
                  </button>
                </div>
              </div>

              <button
                id="btn-cancel-back-home"
                onClick={() => handleNavigateToJourney('home')}
                className="w-full py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl font-bold text-xs transition-colors cursor-pointer"
              >
                ← Back to Support Home
              </button>
            </div>
          </div>
        )}

        {/* ========================================================
            JOURNEY: DELIVERY ISSUE ESCALATION
        ======================================================== */}
        {currentJourney === 'something_wrong_delivery' && (
          <div className="space-y-3 animate-in fade-in duration-200 text-left">
            <div className="flex items-start gap-3">
              <CartoAvatar size="md" className="mt-0.5" />
              <div className="bg-white rounded-2xl rounded-tl-xs p-3.5 border border-gray-200 shadow-2xs text-slate-800 w-full">
                <p className="font-bold text-slate-900 text-xs">
                  What seems to be the problem with your delivery?
                </p>
                <p className="text-[11px] text-slate-500 mt-0.5">
                  Select your issue below. A support case will be generated immediately for priority escalation.
                </p>
              </div>
            </div>

            <div className="pl-10 space-y-2">
              {[
                { label: '🚚 Delivery delay - Expected date has passed', reason: 'Delivery Delay Escalation' },
                { label: '📦 Package arrived damaged or opened', reason: 'Damaged / Opened Package Escalation' },
                { label: '❌ Received incorrect item or missing accessories', reason: 'Wrong Item / Missing Parts Escalation' },
                { label: '👤 Rider marked delivered but package not received', reason: 'False Delivery Status Escalation' },
                { label: '⏱️ Delivery tracking stuck at Hub with no updates', reason: 'Stuck Hub Transfer Investigation' },
                { label: '📍 Need urgent delivery address / contact change', reason: 'Urgent Delivery Info Change' },
                { label: '💬 Other delivery issue', reason: 'General Logistics Escalation' },
              ].map((item, idx) => (
                <button
                  key={idx}
                  id={`btn-problem-opt-${idx}`}
                  onClick={() => {
                    handleCreateNFCRCase(item.reason, 'Delivery Logistics Escalation');
                  }}
                  className="w-full p-3 bg-white hover:bg-pink-50/70 border border-gray-200 hover:border-pink-300 rounded-xl text-left font-bold text-xs text-slate-800 flex items-center justify-between transition-all group shadow-2xs cursor-pointer active:scale-98"
                >
                  <span>{item.label}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-[rgb(236,0,140)] shrink-0 ml-2" />
                </button>
              ))}
            </div>
          </div>
        )}

        {/* ========================================================
            JOURNEY: CASE CREATED (NFCR)
        ======================================================== */}
        {currentJourney === 'case_created_nfcr' && activeCase && (
          <div className="space-y-3 animate-in fade-in duration-200 text-left">
            <div className="flex items-start gap-3">
              <CartoAvatar size="md" className="mt-0.5" />
              <div className="bg-white rounded-2xl rounded-tl-xs p-4 border border-pink-100 shadow-2xs text-slate-800 space-y-2 w-full">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-pink-50 text-[rgb(236,0,140)] font-bold text-[10px] border border-pink-200">
                  <CheckCircle2 className="w-3 h-3" />
                  Support Case Created
                </div>
                <h4 className="text-sm font-bold text-slate-900">
                  Case #{activeCase.caseId} generated for Order #{activeCase.orderNumber}
                </h4>
                <p className="text-[11px] text-slate-600">
                  Issue: <strong>{activeCase.issueType}</strong>
                </p>
                <p className="text-[10px] text-slate-500">
                  Our priority escalation team is actively investigating with the local delivery hub. You will receive an SMS and email notification once updated.
                </p>
              </div>
            </div>

            <div className="pl-10 space-y-2">
              <CaseCard 
                supportCase={activeCase} 
                onTrackCase={() => setShowCasesModal(true)}
              />

              <div className="grid grid-cols-2 gap-2 pt-1">
                <button
                  id="btn-track-case-popup"
                  onClick={() => setShowCasesModal(true)}
                  className="py-2.5 bg-[rgb(236,0,140)] hover:bg-[#d4007d] active:scale-98 text-white font-bold text-xs rounded-xl transition-all shadow-xs flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <FileText className="w-3.5 h-3.5" />
                  Track Case (Pop-up)
                </button>
                <button
                  id="btn-case-returns-popup"
                  onClick={() => setShowReturnsModal(true)}
                  className="py-2.5 bg-pink-50 hover:bg-pink-100 active:scale-98 text-[rgb(236,0,140)] border border-pink-200 font-bold text-xs rounded-xl transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  My Returns (Pop-up)
                </button>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <button
                  id="btn-case-orders-popup"
                  onClick={() => setShowOrdersModal(true)}
                  className="py-2 bg-white hover:bg-slate-50 text-slate-700 border border-gray-300 font-semibold text-xs rounded-xl transition-all flex items-center justify-center gap-1 cursor-pointer"
                >
                  <Package className="w-3 h-3 text-slate-500" />
                  My Orders (Pop-up)
                </button>
                <button
                  id="btn-back-to-home"
                  onClick={() => handleNavigateToJourney('home')}
                  className="py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs rounded-xl transition-all cursor-pointer"
                >
                  Back to Home
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ========================================================
            JOURNEY: HOW-TO GUIDES / FAQ
        ======================================================== */}
        {currentJourney === 'how_to_faq' && (
          <div className="space-y-3 animate-in fade-in duration-200 text-left">
            <div className="flex items-start gap-3">
              <CartoAvatar size="md" className="mt-0.5" />
              <div className="bg-white rounded-2xl rounded-tl-xs p-3.5 border border-slate-200 shadow-2xs text-slate-800 w-full">
                <p className="font-bold text-slate-900 text-xs">
                  Tutorials & Frequently Asked Questions
                </p>
                <p className="text-[11px] text-slate-500 mt-0.5">
                  Select a guide to view visual step-by-step instructions.
                </p>
              </div>
            </div>

            <div className="pl-10 space-y-2">
              {HOW_TO_GUIDES.map((guide) => (
                <button
                  key={guide.id}
                  id={`btn-guide-${guide.id}`}
                  onClick={() => {
                    setActiveGuide(guide);
                    handleNavigateToJourney('how_to_detail');
                  }}
                  className="w-full p-3 bg-white hover:bg-pink-50/60 border border-slate-200 hover:border-pink-200 rounded-xl text-left font-bold text-xs text-slate-800 flex items-center justify-between transition-all group shadow-2xs cursor-pointer"
                >
                  <div>
                    <span className="block text-slate-900 font-bold">{guide.title}</span>
                    <span className="text-[10px] text-slate-500 font-normal">{guide.category} • {guide.steps.length} steps</span>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-[rgb(236,0,140)]" />
                </button>
              ))}
            </div>
          </div>
        )}

        {/* ========================================================
            JOURNEY: HOW-TO GUIDE DETAIL
        ======================================================== */}
        {currentJourney === 'how_to_detail' && activeGuide && (
          <div className="space-y-3 animate-in fade-in duration-200 text-left">
            <div className="flex items-start gap-3">
              <CartoAvatar size="md" className="mt-0.5" />
              <div className="bg-white rounded-2xl rounded-tl-xs p-3.5 border border-slate-200 shadow-2xs text-slate-800 w-full">
                <span className="text-[10px] text-[rgb(236,0,140)] font-bold uppercase tracking-wider block">
                  Interactive Tutorial
                </span>
                <h4 className="text-sm font-bold text-slate-900 mt-0.5">
                  {activeGuide.title}
                </h4>
              </div>
            </div>

            <div className="pl-10 space-y-3">
              <HowToGuideCard guide={activeGuide} />

              <div className="pt-2 flex items-center gap-2">
                <button
                  onClick={() => setShowOrdersModal(true)}
                  className="flex-1 py-2.5 bg-[rgb(236,0,140)] hover:bg-[#d4007d] text-white font-bold text-xs rounded-xl shadow-xs cursor-pointer"
                >
                  Open My Orders
                </button>
                <button
                  onClick={() => handleNavigateToJourney('home')}
                  className="py-2.5 px-4 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl cursor-pointer"
                >
                  Back
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ========================================================
            JOURNEY: ISSUE RESOLVED (BOT FCR CELEBRATION & CSAT)
        ======================================================== */}
        {currentJourney === 'resolved_fcr' && (
          <div className="space-y-3 animate-in fade-in duration-200 text-left">
            <div className="flex items-start gap-3">
              <CartoAvatar size="md" className="mt-0.5" />
              <div className="bg-white rounded-2xl rounded-tl-xs p-4 border border-emerald-200 shadow-2xs text-slate-800 space-y-2.5 w-full">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 font-bold text-xs border border-emerald-200">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  Issue Resolved
                </div>
                <h4 className="font-bold text-slate-900 text-sm">
                  We&apos;re glad Carto could help! 🎉
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Thank you for using Carto Self-Service. Is there anything else you need assistance with today?
                </p>

                {/* Quick Rating in-chat */}
                <div className="pt-2 border-t border-slate-100 space-y-1.5">
                  <span className="text-[11px] font-bold text-slate-700 block">Rate this conversation:</span>
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        onClick={() => {
                          setShowRatingModal(true);
                        }}
                        className="text-amber-400 hover:scale-125 transition-transform text-lg cursor-pointer"
                        title={`${star} Stars`}
                      >
                        ★
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="pl-10 space-y-2">
              <button
                onClick={() => setShowOrdersModal(true)}
                className="w-full py-2.5 bg-[#00acc1] hover:bg-[#0097a7] text-white font-bold text-xs rounded-xl shadow-xs transition-colors cursor-pointer"
              >
                Ask About Another Order
              </button>
              <button
                onClick={() => handleNavigateToJourney('home')}
                className="w-full py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl cursor-pointer"
              >
                Back to Support Home
              </button>
            </div>
          </div>
        )}

        {/* ========================================================
            JOURNEY: UNRESOLVED MENU (Reference Unresolved 1.png & 2.png)
        ======================================================== */}
        {currentJourney === 'unresolved_menu' && (
          <UnresolvedOptionsView
            onConnectLiveAgent={() => handleNavigateToJourney('live_agent_queue')}
            onCreateSupportCase={() => handleCreateNFCRCase('Unresolved Customer Assistance', 'General Escalations')}
            onOpenOrdersModal={() => setShowOrdersModal(true)}
            onOpenGuides={() => handleNavigateToJourney('how_to_faq')}
            onBackToHome={() => handleNavigateToJourney('home')}
          />
        )}

        {/* ========================================================
            JOURNEY: PAYMENT SUPPORT
        ======================================================== */}
        {currentJourney === 'payment_related' && (
          <PaymentSupportView
            orders={ordersList}
            onSelectOrder={(order) => {
              setSelectedOrder(order);
              handleNavigateToJourney('delivery');
            }}
            onCreateCase={(issue, cat) => handleCreateNFCRCase(issue, cat)}
            onOpenOrdersModal={() => setShowOrdersModal(true)}
            onBackToHome={() => handleNavigateToJourney('home')}
            onResolved={handleMarkResolved}
            onUnresolved={() => handleMarkUnresolved('payment_related')}
          />
        )}

        {/* ========================================================
            JOURNEY: RETURN & REFUND
        ======================================================== */}
        {(currentJourney === 'return_refund' || currentJourney === 'refund_status') && (
          <ReturnRefundView
            orders={ordersList}
            selectedOrder={selectedOrder}
            onSelectOrder={(order) => setSelectedOrder(order)}
            onOpenReturnsModal={() => setShowReturnsModal(true)}
            onOpenOrdersModal={() => setShowOrdersModal(true)}
            onCreateCase={(issue, cat) => handleCreateNFCRCase(issue, cat)}
            onBackToHome={() => handleNavigateToJourney('home')}
            onResolved={handleMarkResolved}
            onUnresolved={() => handleMarkUnresolved('return_refund')}
          />
        )}

        {/* ========================================================
            JOURNEY: ACCOUNT SUPPORT
        ======================================================== */}
        {currentJourney === 'account_help' && (
          <AccountSupportView
            onCreateCase={(issue, cat) => handleCreateNFCRCase(issue, cat)}
            onBackToHome={() => handleNavigateToJourney('home')}
            onResolved={handleMarkResolved}
            onUnresolved={() => handleMarkUnresolved('account_help')}
          />
        )}

        {/* ========================================================
            JOURNEY: OTHER SERVICES & OFFERS
        ======================================================== */}
        {currentJourney === 'other_services' && (
          <OtherServicesView
            onOpenWarranty={() => handleSelectSuggestedOption('Warranty Claim')}
            onOpenLiveAgent={() => handleNavigateToJourney('live_agent_queue')}
            onOpenRating={() => setShowRatingModal(true)}
            onBackToHome={() => handleNavigateToJourney('home')}
            onResolved={handleMarkResolved}
            onUnresolved={() => handleMarkUnresolved('other_services')}
          />
        )}

        {/* ========================================================
            JOURNEY: LIVE AGENT QUEUE / CHAT
        ======================================================== */}
        {(currentJourney === 'live_agent_queue' || currentJourney === 'live_agent_chat') && (
          <LiveAgentView
            chatId={chatId}
            onResolved={() => handleMarkResolved()}
            onEndChat={() => handleNavigateToJourney('home')}
          />
        )}
      </div>

      {/* 3. Bottom Quick Action Shortcuts Bar (Reference Images 1 & 2) */}
      <div className="bg-white/95 px-3 py-1.5 border-t border-slate-100 shrink-0 select-none overflow-x-auto no-scrollbar flex items-center gap-2">
        <button
          id="btn-shortcut-find-product"
          onClick={() => {
            triggerUserAction('Find A Product', () => {
              const botReply: ChatMessage = {
                id: `msg-${Date.now()}`,
                sender: 'bot',
                text: 'Here are popular products right now on Cartup:',
                timestamp: formatCurrentTime(),
              };
              setMessages((prev) => [...prev, botReply]);
            });
          }}
          className="px-3.5 py-1.5 rounded-full border border-[#00c2cb] text-[#00828a] hover:bg-[#e6f9fb] text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer shrink-0"
        >
          Find A Product
        </button>

        <button
          id="btn-shortcut-my-orders"
          onClick={() => setShowOrdersModal(true)}
          className="px-3.5 py-1.5 rounded-full border border-[#00c2cb] text-[#00828a] hover:bg-[#e6f9fb] text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer shrink-0"
        >
          My Orders
        </button>

        <button
          id="btn-shortcut-offer-list"
          onClick={() => handleSelectSuggestedOption('Exciting Offers and Discounts')}
          className="px-3.5 py-1.5 rounded-full border border-[#00c2cb] text-[#00828a] hover:bg-[#e6f9fb] text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer shrink-0"
        >
          Offer List
        </button>

        <button
          id="btn-shortcut-payment"
          onClick={() => {
            triggerUserAction('Payment Support', () => {
              handleNavigateToJourney('payment_related');
            });
          }}
          className="px-3.5 py-1.5 rounded-full border border-[#00c2cb] text-[#00828a] hover:bg-[#e6f9fb] text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer shrink-0"
        >
          Payment
        </button>

        <button
          id="btn-shortcut-warranty"
          onClick={() => handleSelectSuggestedOption('Warranty Claim')}
          className="px-3.5 py-1.5 rounded-full border border-[#00c2cb] text-[#00828a] hover:bg-[#e6f9fb] text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer shrink-0"
        >
          Warranty Claim
        </button>

        <button
          id="btn-shortcut-returns"
          onClick={() => setShowReturnsModal(true)}
          className="px-3.5 py-1.5 rounded-full border border-[#00c2cb] text-[#00828a] hover:bg-[#e6f9fb] text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer shrink-0"
        >
          My Returns
        </button>
      </div>

      {/* 4. Message Input Area (Reference Images 1, 2, 3) */}
      <div className="p-3 bg-white border-t border-slate-100 shrink-0">
        <div className="flex items-center gap-2">
          {/* In active conversation: Show Orders and Attach buttons (Reference Image 3) */}
          {messages.length > 0 ? (
            <div className="flex items-center gap-2 shrink-0 pr-1">
              <button
                id="btn-bottom-orders"
                onClick={() => setShowOrdersModal(true)}
                title="Select Order"
                className="flex flex-col items-center justify-center text-slate-500 hover:text-[rgb(236,0,140)] transition-colors cursor-pointer"
              >
                <FileText className="w-4 h-4" />
                <span className="text-[9px] font-medium leading-tight mt-0.5">Orders</span>
              </button>
              <button
                id="btn-bottom-attach"
                onClick={() => fileInputRef.current?.click()}
                title="Attach Screenshot or Invoice"
                className="flex flex-col items-center justify-center text-slate-500 hover:text-[#00acc1] transition-colors cursor-pointer"
              >
                <Paperclip className="w-4 h-4" />
                <span className="text-[9px] font-medium leading-tight mt-0.5">Attach</span>
              </button>
              <input
                ref={fileInputRef}
                type="file"
                className="hidden"
                onChange={(e) => {
                  if (e.target.files && e.target.files[0]) {
                    const fname = e.target.files[0].name;
                    triggerUserAction(`Attached document: ${fname}`, () => {
                      const botReply: ChatMessage = {
                        id: `msg-${Date.now()}`,
                        sender: 'bot',
                        text: `Received attachment: "${fname}". Our team will review this document alongside your support ticket.`,
                        timestamp: formatCurrentTime(),
                      };
                      setMessages((prev) => [...prev, botReply]);
                    });
                  }
                }}
              />
            </div>
          ) : (
            /* In initial state: Plus Circle Icon Button (Reference Image 1 & 2) */
            <button
              id="btn-initial-plus"
              onClick={() => setShowOrdersModal(true)}
              title="Select Order"
              className="text-slate-600 hover:text-slate-900 transition-colors cursor-pointer shrink-0"
            >
              <PlusCircle className="w-6 h-6 stroke-[1.75]" />
            </button>
          )}

          {/* Text Input Container with Microphone Icon */}
          <div className="relative flex-1">
            <input
              id="chatbot-quick-input"
              type="text"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSendInput()}
              placeholder="Type here...."
              className="w-full bg-white text-slate-900 pl-3.5 pr-8 py-2 rounded-xl text-xs border border-slate-300 focus:border-[#00acc1] focus:ring-1 focus:ring-[#00acc1] outline-none transition-all placeholder:text-slate-400 font-normal"
            />
            {/* Microphone Icon */}
            <button
              id="btn-voice-input"
              onClick={handleMicClick}
              title="Voice Input (Speech to Text)"
              className={`absolute right-2.5 top-1/2 -translate-y-1/2 text-[#00acc1] hover:text-[#008b9e] cursor-pointer transition-colors ${
                micActive ? 'animate-pulse text-rose-500 scale-110' : ''
              }`}
            >
              <Mic className="w-4 h-4" />
            </button>
          </div>

          {/* Magenta Pink Send Button (Reference Images 1, 2, 3) */}
          <button
            id="btn-chatbot-send"
            onClick={handleSendInput}
            disabled={!inputVal.trim()}
            aria-label="Send Message"
            className="w-9 h-9 bg-[rgb(236,0,140)] hover:bg-[#d4007d] disabled:opacity-40 text-white rounded-xl flex items-center justify-center shrink-0 transition-all shadow-xs cursor-pointer active:scale-95"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* 5. Rating & Review Modal */}
      <RatingReviewModal
        isOpen={showRatingModal}
        onClose={() => {
          setShowRatingModal(false);
          onClose();
        }}
        onSubmitReview={(review) => {
          console.log('Customer Review submitted:', review);
        }}
      />

      {/* 6. My Orders Selection Modal (Reference Image 4) */}
      <MyOrdersModal
        isOpen={showOrdersModal}
        onClose={() => setShowOrdersModal(false)}
        orders={ordersList}
        onSelectOrder={(order) => {
          setSelectedOrder(order);
          handleNavigateToJourney('delivery');
        }}
      />

      {/* 7. My Returns Selection Modal (Reference Image 5) */}
      <MyReturnsModal
        isOpen={showReturnsModal}
        onClose={() => setShowReturnsModal(false)}
        orders={ordersList}
        onSelectReturn={(order) => {
          setSelectedOrder(order);
          if (order.status === 'Refund Processing') {
            handleNavigateToJourney('refund_status');
          } else {
            handleNavigateToJourney('return_refund');
          }
        }}
      />

      {/* 8. My Cases Modal (Case Dossier) */}
      <MyCasesModal
        isOpen={showCasesModal}
        onClose={() => setShowCasesModal(false)}
        cases={casesList}
        onSelectCase={(c) => {
          setActiveCase(c);
          handleNavigateToJourney('case_created_nfcr');
        }}
      />

      {/* 9. Track Package Detailed Bottom Sheet (Reference track.png) */}
      <TrackPackageModal
        isOpen={showTrackModal}
        onClose={() => setShowTrackModal(false)}
        order={selectedOrder}
      />
    </div>
  );
};
