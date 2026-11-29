export type JourneyType = 
  | 'home'
  | 'order_related'
  | 'delivery'
  | 'order_cancel_flow'
  | 'order_cancel_success'
  | 'something_wrong_delivery'
  | 'delivery_late'
  | 'delivery_troubleshoot_2'
  | 'delivery_address_change'
  | 'payment_related'
  | 'payment_paid_pending'
  | 'payment_deducted_unconfirmed'
  | 'payment_failed_guide'
  | 'payment_troubleshoot_2'
  | 'return_refund'
  | 'return_request_flow'
  | 'return_request_success'
  | 'refund_status'
  | 'return_how_to'
  | 'how_to_faq'
  | 'how_to_detail'
  | 'account_help'
  | 'other_services'
  | 'case_tracking'
  | 'unresolved_menu'
  | 'live_agent_queue'
  | 'live_agent_chat'
  | 'resolved_fcr'
  | 'case_created_nfcr';

export type ConversationOutcome = 'ACTIVE' | 'BOT_FCR' | 'NFCR_CREATED' | 'LIVE_AGENT' | 'ABANDONED';

export interface OrderItem {
  id: string;
  name: string;
  image: string;
  price: number;
  quantity: number;
  variant?: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  items: OrderItem[];
  itemCount: number;
  totalAmount: number;
  status: 'Order Placed' | 'Confirmed' | 'Packed' | 'Shipped' | 'Out for Delivery' | 'Delivered' | 'Cancelled' | 'Refund Processing' | 'Refund Completed';
  statusDescription: string;
  subMessage?: string;
  expectedDate: string;
  orderDate: string;
  placedTime: string;
  deliveryHub?: string;
  latestUpdateDate?: string;
  latestUpdateTime?: string;
  paymentMethod: string;
  paymentStatus: 'Successful' | 'Pending' | 'Failed' | 'Refunded';
  sellerName?: string;
  fulfilledBy?: 'Fulfilled by Cartup' | 'Fulfilled by Seller' | string;
  statusBadge?: 'Pending' | 'Confirmed' | 'Cancelled';
  returnRequestId?: string;
  returnStatus?: string;
  refundAmount?: number;
  refundMethod?: string;
  refundExpectedDays?: string;
}

export interface SupportCase {
  caseId: string; // e.g. NFCR-789456
  orderId?: string;
  orderNumber?: string;
  issueType: string;
  category: string;
  createdAt: string;
  status: 'Case Created' | 'Case Received' | 'Under Review' | 'Resolution' | 'Closed';
  simpleStatus?: 'Resolved' | 'Pending' | 'On Hold';
  statusMessage: string;
  agentMessage?: string;
  assignedTeam: string;
  nextUpdateETA: string;
  chatId: string;
  summary: string;
}

export interface CustomerReview {
  rating: number; // 1 to 5
  comment?: string;
  tags?: string[];
  createdAt: string;
}

export interface HowToStep {
  stepNumber: number;
  title: string;
  description: string;
  uiFrameType: 'orders_list' | 'order_select' | 'cancel_button' | 'reason_select' | 'confirm_dialog' | 'voucher_box' | 'return_form' | 'address_form';
}

export interface HowToGuide {
  id: string;
  title: string;
  category: string;
  steps: HowToStep[];
  deepLinkText?: string;
  deepLinkAction?: string;
}

export interface MessageActionOption {
  id: string;
  label: string;
  action: () => void;
  variant?: 'primary' | 'secondary' | 'danger' | 'success' | 'outline' | 'pill';
  icon?: string;
}

export interface ChatMessage {
  id: string;
  sender: 'bot' | 'user' | 'agent' | 'system';
  timestamp: string;
  text?: string;
  orderCard?: Order;
  timelineType?: 'order_status' | 'refund_status' | 'case_status';
  timelineCurrentStep?: number;
  caseCard?: SupportCase;
  howToGuide?: HowToGuide;
  promotionalCard?: {
    title: string;
    description: string;
    discountBadge?: string;
    ctaText: string;
    ctaAction: string;
    bgColor?: string;
  };
  options?: MessageActionOption[];
  isTyping?: boolean;
}

export interface AgentAccessMetrics {
  score: number; // 0 to 10
  unresolvedAttempts: number;
  troubleshootingStepsCount: number;
  agentKeywordHits: number;
  isEligible: boolean;
  scoreReasons: string[];
}
