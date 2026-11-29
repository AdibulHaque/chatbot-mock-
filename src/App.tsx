import React, { useState } from 'react';
import { EcommerceWebsite } from './components/EcommerceWebsite';
import { StakeholderToolbar } from './components/StakeholderToolbar';
import { ChatbotLauncher } from './components/ChatbotLauncher';
import { ChatWindow } from './components/ChatWindow';
import { MyOrdersModal } from './components/MyOrdersModal';
import { MyReturnsModal } from './components/MyReturnsModal';
import { MyCasesModal } from './components/MyCasesModal';
import { MOCK_ORDERS, MOCK_CASES } from './data/mockData';
import { JourneyType, AgentAccessMetrics, ConversationOutcome, Order, SupportCase } from './types';

export default function App() {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isAgentOnline, setIsAgentOnline] = useState(true);
  const [overrideJourney, setOverrideJourney] = useState<JourneyType | null>(null);
  
  // App-level selection popups
  const [isOrdersModalOpen, setIsOrdersModalOpen] = useState(false);
  const [isReturnsModalOpen, setIsReturnsModalOpen] = useState(false);
  const [isCasesModalOpen, setIsCasesModalOpen] = useState(false);

  const [agentMetrics, setAgentMetrics] = useState<AgentAccessMetrics>({
    score: 0,
    unresolvedAttempts: 0,
    troubleshootingStepsCount: 0,
    agentKeywordHits: 0,
    isEligible: false,
    scoreReasons: [],
  });

  const [outcome, setOutcome] = useState<ConversationOutcome>('ACTIVE');

  // Trigger specific flow from stakeholder bar or website buttons
  const handleTriggerFlow = (flowName: string, journey: JourneyType) => {
    setIsChatOpen(true);
    setOverrideJourney(journey);
  };

  const handleOpenChatWithJourney = (journey: JourneyType) => {
    setIsChatOpen(true);
    setOverrideJourney(journey);
  };

  const handleSelectOrderFromPopup = (order: Order) => {
    setIsChatOpen(true);
    setOverrideJourney('delivery');
  };

  const handleSelectReturnFromPopup = (order: Order) => {
    setIsChatOpen(true);
    if (order.status === 'Refund Processing') {
      setOverrideJourney('refund_status');
    } else {
      setOverrideJourney('return_refund');
    }
  };

  const handleSelectCaseFromPopup = (c: SupportCase) => {
    setIsChatOpen(true);
    setOverrideJourney('case_tracking');
  };

  const handleResetSession = () => {
    setOutcome('ACTIVE');
    setAgentMetrics({
      score: 0,
      unresolvedAttempts: 0,
      troubleshootingStepsCount: 0,
      agentKeywordHits: 0,
      isEligible: false,
      scoreReasons: [],
    });
    setOverrideJourney('home');
  };

  return (
    <div className="relative min-h-screen bg-[#F2F4F7] font-['Plus_Jakarta_Sans',sans-serif]">
      {/* 1. Top Stakeholder Test Toolbar */}
      <StakeholderToolbar
        onTriggerFlow={handleTriggerFlow}
        isAgentOnline={isAgentOnline}
        onToggleAgentOnline={() => setIsAgentOnline(!isAgentOnline)}
        agentMetrics={agentMetrics}
        outcome={outcome}
        onReset={handleResetSession}
        onOpenChat={() => setIsChatOpen(true)}
      />

      {/* 2. Realistic Cartup E-Commerce Website Storefront */}
      <EcommerceWebsite
        onOpenChatWithJourney={handleOpenChatWithJourney}
        onOpenMyOrdersModal={() => setIsOrdersModalOpen(true)}
        onOpenMyReturnsModal={() => setIsReturnsModalOpen(true)}
        onOpenMyCasesModal={() => setIsCasesModalOpen(true)}
      />

      {/* 3. Floating Chatbot Launcher Button in Bottom-Right */}
      <ChatbotLauncher
        isOpen={isChatOpen}
        onToggle={() => setIsChatOpen(!isChatOpen)}
        unreadCount={isChatOpen ? 0 : 1}
      />

      {/* 4. The Guided Self-Service Chatbot Drawer / Window */}
      <ChatWindow
        isOpen={isChatOpen}
        onClose={() => setIsChatOpen(false)}
        onMinimize={() => setIsChatOpen(false)}
        isAgentOnline={isAgentOnline}
        onOutcomeChange={(newOutcome) => setOutcome(newOutcome)}
        onScoreChange={(newMetrics) => setAgentMetrics(newMetrics)}
        overrideJourney={overrideJourney}
        onResetOverride={() => setOverrideJourney(null)}
      />

      {/* App-level Modals for Separate My Orders / My Returns / My Cases */}
      <MyOrdersModal
        isOpen={isOrdersModalOpen}
        onClose={() => setIsOrdersModalOpen(false)}
        orders={MOCK_ORDERS}
        onSelectOrder={handleSelectOrderFromPopup}
      />

      <MyReturnsModal
        isOpen={isReturnsModalOpen}
        onClose={() => setIsReturnsModalOpen(false)}
        orders={MOCK_ORDERS}
        onSelectReturn={handleSelectReturnFromPopup}
      />

      <MyCasesModal
        isOpen={isCasesModalOpen}
        onClose={() => setIsCasesModalOpen(false)}
        cases={MOCK_CASES}
        onSelectCase={handleSelectCaseFromPopup}
      />
    </div>
  );
}
