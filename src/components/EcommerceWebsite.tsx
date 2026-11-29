import React, { useState } from 'react';
import { 
  Search, 
  ShoppingCart, 
  Heart, 
  User, 
  Package, 
  Truck, 
  ShieldCheck, 
  RotateCcw, 
  Headphones, 
  ChevronRight, 
  Sparkles, 
  Tag, 
  Clock, 
  CheckCircle2,
  Menu,
  ExternalLink,
  Flame
} from 'lucide-react';
import { MOCK_STORE_PRODUCTS, MOCK_ORDERS } from '../data/mockData';
import { JourneyType } from '../types';

interface EcommerceWebsiteProps {
  onOpenChatWithJourney: (journey: JourneyType) => void;
  onOpenMyOrdersModal?: () => void;
  onOpenMyReturnsModal?: () => void;
  onOpenMyCasesModal?: () => void;
}

export const EcommerceWebsite: React.FC<EcommerceWebsiteProps> = ({
  onOpenChatWithJourney,
  onOpenMyOrdersModal,
  onOpenMyReturnsModal,
  onOpenMyCasesModal,
}) => {
  const [activeTab, setActiveTab] = useState<'store' | 'my_orders'>('store');
  const [searchQuery, setSearchQuery] = useState('');
  const [cartCount, setCartCount] = useState(2);

  const activeOrder = MOCK_ORDERS.find(o => o.status === 'Out for Delivery') || MOCK_ORDERS[0];

  return (
    <div className="min-h-screen bg-[#F2F4F7] text-slate-900 flex flex-col text-left selection:bg-pink-100">
      {/* Top Notification Bar */}
      <div className="bg-slate-900 text-white text-[11px] py-1.5 px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="bg-gradient-to-r from-[rgb(236,0,140)] to-[rgb(0,172,212)] text-white px-2 py-0.5 rounded text-[10px] font-bold">EID FEST</span>
            <span>Free Express Delivery across Dhaka & Chittagong on orders over ৳1,000</span>
          </div>
          <div className="hidden sm:flex items-center gap-4 text-slate-300">
            <button
              onClick={() => onOpenMyOrdersModal ? onOpenMyOrdersModal() : onOpenChatWithJourney('order_related')}
              className="hover:text-white flex items-center gap-1 transition-colors cursor-pointer"
            >
              <Truck className="w-3 h-3 text-[rgb(0,172,212)]" />
              Track Order
            </button>
            <button
              onClick={() => onOpenMyReturnsModal ? onOpenMyReturnsModal() : onOpenChatWithJourney('return_refund')}
              className="hover:text-white flex items-center gap-1 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3 h-3 text-[rgb(236,0,140)]" />
              My Returns
            </button>
            <button
              onClick={() => onOpenMyCasesModal ? onOpenMyCasesModal() : onOpenChatWithJourney('case_tracking')}
              className="hover:text-white flex items-center gap-1 transition-colors cursor-pointer"
            >
              <Clock className="w-3 h-3 text-amber-400" />
              My Cases
            </button>
            <button
              onClick={() => onOpenChatWithJourney('home')}
              className="hover:text-white flex items-center gap-1 transition-colors cursor-pointer"
            >
              <Headphones className="w-3 h-3 text-emerald-400" />
              Customer Support
            </button>
            <span>English / BDT (৳)</span>
          </div>
        </div>
      </div>

      {/* Main Navigation Header */}
      <header className="bg-white border-b border-gray-200 sticky top-12 z-30 shadow-2xs">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
          {/* Logo */}
          <div className="flex items-center gap-2.5 cursor-pointer" onClick={() => setActiveTab('store')}>
            <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-[rgb(236,0,140)] to-[rgb(0,172,212)] flex items-center justify-center text-white font-black text-xl shadow-xs">
              C
            </div>
            <div>
              <span className="font-extrabold text-xl tracking-tight text-slate-900 flex items-center gap-0.5">
                Cartup<span className="text-[rgb(236,0,140)]">.</span>
              </span>
              <span className="text-[10px] text-slate-500 font-semibold tracking-wider block -mt-1 uppercase">
                Smart Commerce
              </span>
            </div>
          </div>

          {/* Search Bar */}
          <div className="flex-1 max-w-xl hidden md:block">
            <div className="relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search for Samsung A55, Redmi Buds, Nike shoes..."
                className="w-full pl-10 pr-24 py-2.5 bg-gray-100 focus:bg-white text-xs rounded-xl border border-transparent focus:border-[rgb(236,0,140)] outline-none transition-all"
              />
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <button className="absolute right-1.5 top-1/2 -translate-y-1/2 px-3.5 py-1.5 bg-gradient-to-r from-[rgb(236,0,140)] to-[rgb(0,172,212)] hover:opacity-90 text-white rounded-lg text-xs font-semibold shadow-xs transition-opacity cursor-pointer">
                Search
              </button>
            </div>
          </div>

          {/* User Nav Actions */}
          <div className="flex items-center gap-2">
            {/* My Orders Popup Trigger */}
            <button
              id="nav-my-orders-btn"
              onClick={() => onOpenMyOrdersModal ? onOpenMyOrdersModal() : setActiveTab(activeTab === 'my_orders' ? 'store' : 'my_orders')}
              className="px-3 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all text-slate-700 hover:bg-pink-50 hover:text-[rgb(236,0,140)] border border-transparent hover:border-pink-200 cursor-pointer"
            >
              <Package className="w-4 h-4 text-[rgb(236,0,140)]" />
              <span className="hidden sm:inline">My Orders</span>
              <span className="w-2 h-2 rounded-full bg-[rgb(236,0,140)]" />
            </button>

            {/* My Returns Popup Trigger */}
            <button
              id="nav-my-returns-btn"
              onClick={() => onOpenMyReturnsModal ? onOpenMyReturnsModal() : onOpenChatWithJourney('return_refund')}
              className="px-3 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all text-slate-700 hover:bg-pink-50 hover:text-[rgb(236,0,140)] border border-transparent hover:border-pink-200 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4 text-[rgb(236,0,140)]" />
              <span className="hidden sm:inline">My Returns</span>
            </button>

            {/* My Cases Popup Trigger */}
            <button
              id="nav-my-cases-btn"
              onClick={() => onOpenMyCasesModal ? onOpenMyCasesModal() : onOpenChatWithJourney('case_tracking')}
              className="px-3 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all text-slate-700 hover:bg-cyan-50 hover:text-[rgb(0,172,212)] border border-transparent hover:border-cyan-200 cursor-pointer"
            >
              <Clock className="w-4 h-4 text-[rgb(0,172,212)]" />
              <span className="hidden md:inline">My Cases</span>
            </button>

            <button
              id="nav-help-center-btn"
              onClick={() => onOpenChatWithJourney('home')}
              className="px-3 py-2 bg-gray-100 hover:bg-pink-50 text-slate-700 hover:text-[rgb(236,0,140)] rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors border border-gray-200 cursor-pointer"
            >
              <Headphones className="w-4 h-4 text-[rgb(236,0,140)]" />
              <span className="hidden sm:inline">Help Center</span>
            </button>

            <button className="p-2.5 rounded-xl hover:bg-gray-100 text-slate-700 relative cursor-pointer">
              <ShoppingCart className="w-5 h-5" />
              <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-[rgb(236,0,140)] text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            </button>
          </div>
        </div>

        {/* Categories Bar */}
        <div className="border-t border-gray-100 px-4 py-2 bg-white">
          <div className="max-w-7xl mx-auto flex items-center gap-6 overflow-x-auto no-scrollbar text-xs font-medium text-slate-600">
            <button className="text-[rgb(236,0,140)] font-bold flex items-center gap-1 shrink-0 cursor-pointer">
              <Flame className="w-3.5 h-3.5 text-[rgb(236,0,140)]" /> All Categories
            </button>
            <span className="hover:text-slate-900 cursor-pointer shrink-0">Electronics & Phones</span>
            <span className="hover:text-slate-900 cursor-pointer shrink-0">Audio & Wearables</span>
            <span className="hover:text-slate-900 cursor-pointer shrink-0">Men & Women Fashion</span>
            <span className="hover:text-slate-900 cursor-pointer shrink-0">Home Appliances</span>
            <span className="hover:text-slate-900 cursor-pointer shrink-0">Computer Accessories</span>
            <span className="hover:text-slate-900 cursor-pointer text-[rgb(0,172,212)] font-bold shrink-0">⚡ Flash Deals</span>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-4 py-6 space-y-6 flex-1 w-full">
        {/* Active Order Sticky Alert Bar */}
        <div className="bg-slate-900 text-white rounded-2xl p-4 sm:p-5 shadow-xs relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-4 border border-slate-800">
          <div className="flex items-start sm:items-center gap-3.5">
            <div className="w-11 h-11 rounded-xl bg-pink-500/20 border border-pink-500/30 flex items-center justify-center text-pink-400 shrink-0">
              <Truck className="w-6 h-6 animate-pulse text-[rgb(0,172,212)]" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold uppercase tracking-wider bg-pink-500/30 text-pink-200 px-2 py-0.5 rounded-md">
                  Active Dispatch #{activeOrder.orderNumber}
                </span>
                <span className="text-xs text-slate-300">Expected: <strong>Today by 8:00 PM</strong></span>
              </div>
              <h3 className="text-sm sm:text-base font-bold text-white mt-0.5">
                Samsung Galaxy A55 is currently Out for Delivery
              </h3>
              <p className="text-xs text-slate-300 mt-0.5">
                Rider assigned from Dhaka Delivery Hub. Need live status or have an issue?
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              id="store-track-in-chat-btn"
              onClick={() => onOpenChatWithJourney('delivery')}
              className="px-4 py-2.5 bg-gradient-to-r from-[rgb(236,0,140)] to-[rgb(0,172,212)] hover:opacity-95 text-white rounded-xl text-xs font-bold shadow-xs transition-all flex items-center gap-1.5 active:scale-95 cursor-pointer"
            >
              <Headphones className="w-4 h-4" />
              Track in Support Chat
            </button>
            <button
              onClick={() => onOpenChatWithJourney('something_wrong_delivery')}
              className="px-3 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl text-xs font-medium transition-colors cursor-pointer border border-slate-700"
            >
              Report Delay
            </button>
          </div>
        </div>

        {/* MY ORDERS TAB VIEW */}
        {activeTab === 'my_orders' && (
          <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-xs space-y-4">
            <div className="flex items-center justify-between pb-4 border-b border-gray-100">
              <div>
                <h2 className="text-base font-bold text-slate-900">Your Orders</h2>
                <p className="text-xs text-slate-500">Manage and track your ongoing and past orders.</p>
              </div>
              <button
                onClick={() => setActiveTab('store')}
                className="text-xs text-[rgb(236,0,140)] font-bold hover:underline cursor-pointer"
              >
                Back to Shopping Store
              </button>
            </div>

            <div className="space-y-4">
              {MOCK_ORDERS.map((ord) => (
                <div key={ord.id} className="p-4 rounded-xl border border-gray-200 bg-gray-50/60 hover:bg-white transition-all">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-gray-200">
                    <div className="flex items-center gap-3">
                      <span className="font-mono font-bold text-xs text-slate-900">Order #{ord.orderNumber}</span>
                      <span className="text-xs text-slate-500">Placed on {ord.orderDate}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                        ord.status === 'Out for Delivery'
                          ? 'bg-pink-100 text-[rgb(236,0,140)] border border-pink-200'
                          : ord.status === 'Delivered'
                          ? 'bg-green-100 text-green-700 border border-green-200'
                          : 'bg-cyan-100 text-[rgb(0,140,180)] border border-cyan-200'
                      }`}>
                        {ord.status}
                      </span>
                      <button
                        onClick={() => onOpenChatWithJourney('delivery')}
                        className="px-3 py-1 bg-white hover:bg-pink-50 text-[rgb(236,0,140)] border border-pink-200 rounded-lg text-xs font-bold shadow-2xs transition-colors cursor-pointer"
                      >
                        Support Chat
                      </button>
                    </div>
                  </div>

                  <div className="py-3 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <img
                        src={ord.items[0]?.image}
                        alt={ord.items[0]?.name}
                        className="w-14 h-14 rounded-xl object-cover border border-gray-200 bg-white"
                        referrerPolicy="no-referrer"
                      />
                      <div>
                        <h4 className="text-xs font-bold text-slate-900">{ord.items[0]?.name}</h4>
                        <p className="text-xs text-slate-500">
                          Qty: {ord.items[0]?.quantity} • Total: <strong className="text-slate-900">৳{ord.totalAmount.toLocaleString()}</strong>
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="text-xs text-slate-500 block">Payment</span>
                      <span className="text-xs font-semibold text-slate-800">{ord.paymentMethod}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* HERO PROMOTIONAL BANNER */}
        {activeTab === 'store' && (
          <>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              {/* Big Hero Banner */}
              <div className="lg:col-span-2 bg-gradient-to-r from-[rgb(236,0,140)] via-pink-600 to-[rgb(0,172,212)] text-white rounded-2xl p-6 sm:p-8 relative overflow-hidden flex flex-col justify-between min-h-[240px] shadow-xs">
                <div className="space-y-2 z-10 max-w-md">
                  <span className="inline-flex items-center gap-1.5 bg-white/20 text-white px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider backdrop-blur-xs">
                    <Sparkles className="w-3.5 h-3.5" />
                    Special Eid Shopping Campaign
                  </span>
                  <h1 className="text-2xl sm:text-3xl font-extrabold text-white leading-tight">
                    Upgrade Your Tech with Guaranteed Fast Delivery
                  </h1>
                  <p className="text-xs text-pink-50 leading-relaxed">
                    Get up to ৳500 off on selected smartphones, noise cancelling audio, and smart gadgets.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-4 z-10">
                  <button
                    onClick={() => onOpenChatWithJourney('home')}
                    className="px-5 py-2.5 bg-white hover:bg-gray-100 text-[rgb(236,0,140)] rounded-xl text-xs font-bold shadow-xs transition-all active:scale-95 cursor-pointer"
                  >
                    Claim Voucher in Support
                  </button>
                  <button
                    onClick={() => onOpenChatWithJourney('how_to_faq')}
                    className="px-4 py-2.5 bg-pink-700/80 hover:bg-pink-700 text-white border border-white/30 rounded-xl text-xs font-semibold cursor-pointer"
                  >
                    View Shopping Guides
                  </button>
                </div>
              </div>

              {/* Quick Self-Service Support Card */}
              <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-xs flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between pb-3 border-b border-gray-100">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-xl bg-pink-50 text-[rgb(236,0,140)] flex items-center justify-center font-bold">
                        <Headphones className="w-4 h-4" />
                      </div>
                      <div>
                        <h3 className="text-xs font-bold text-slate-900">Cartup Self-Service</h3>
                        <span className="text-[10px] text-emerald-600 font-semibold flex items-center gap-1">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                          Online • Instant Resolution
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 space-y-2 text-xs">
                    <button
                      onClick={() => onOpenChatWithJourney('order_related')}
                      className="w-full p-2.5 rounded-xl bg-gray-50 hover:bg-pink-50 text-slate-700 hover:text-[rgb(236,0,140)] text-left font-semibold flex items-center justify-between transition-colors border border-gray-100 cursor-pointer"
                    >
                      <span>📦 Track active order</span>
                      <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
                    </button>
                    <button
                      onClick={() => onOpenChatWithJourney('return_refund')}
                      className="w-full p-2.5 rounded-xl bg-gray-50 hover:bg-pink-50 text-slate-700 hover:text-[rgb(236,0,140)] text-left font-semibold flex items-center justify-between transition-colors border border-gray-100 cursor-pointer"
                    >
                      <span>🔄 Return an item or refund</span>
                      <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
                    </button>
                    <button
                      onClick={() => onOpenChatWithJourney('payment_related')}
                      className="w-full p-2.5 rounded-xl bg-gray-50 hover:bg-cyan-50 text-slate-700 hover:text-[rgb(0,172,212)] text-left font-semibold flex items-center justify-between transition-colors border border-gray-100 cursor-pointer"
                    >
                      <span>💳 Payment & bKash help</span>
                      <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
                    </button>
                    <button
                      onClick={() => onOpenChatWithJourney('case_tracking')}
                      className="w-full p-2.5 rounded-xl bg-gray-50 hover:bg-pink-50 text-slate-700 hover:text-[rgb(236,0,140)] text-left font-semibold flex items-center justify-between transition-colors border border-gray-100 cursor-pointer"
                    >
                      <span>📁 Check my NFCR support cases</span>
                      <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
                    </button>
                  </div>
                </div>

                <button
                  id="btn-open-chatbot-hero"
                  onClick={() => onOpenChatWithJourney('home')}
                  className="w-full mt-4 py-2.5 bg-gradient-to-r from-[rgb(236,0,140)] to-[rgb(0,172,212)] hover:opacity-95 text-white rounded-xl text-xs font-bold transition-all shadow-xs flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Headphones className="w-3.5 h-3.5" />
                  Launch Guided Chatbot
                </button>
              </div>
            </div>

            {/* TRUST & SERVICE PROPOSITIONS */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              <div className="p-4 bg-white rounded-xl border border-gray-200 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-cyan-50 text-[rgb(0,172,212)] flex items-center justify-center shrink-0">
                  <Truck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-900">24-48h Delivery</h4>
                  <p className="text-[11px] text-slate-500">Real-time driver updates</p>
                </div>
              </div>

              <div className="p-4 bg-white rounded-xl border border-gray-200 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                  <RotateCcw className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-900">7-Day Free Returns</h4>
                  <p className="text-[11px] text-slate-500">No hassle self-service</p>
                </div>
              </div>

              <div className="p-4 bg-white rounded-xl border border-gray-200 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-pink-50 text-[rgb(236,0,140)] flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-900">100% Genuine</h4>
                  <p className="text-[11px] text-slate-500">Verified official brands</p>
                </div>
              </div>

              <div className="p-4 bg-white rounded-xl border border-gray-200 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-pink-50 text-[rgb(236,0,140)] flex items-center justify-center shrink-0">
                  <Headphones className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-900">Tree-Based Support</h4>
                  <p className="text-[11px] text-slate-500">Instant bot resolution</p>
                </div>
              </div>
            </div>

            {/* FEATURED PRODUCTS STOREFRONT */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-base font-bold text-slate-900">Featured & Trending Products</h3>
                  <p className="text-xs text-slate-500">Official authentic electronics with warranty.</p>
                </div>
                <button className="text-xs font-bold text-[rgb(236,0,140)] hover:text-[#d4007d] flex items-center gap-1 cursor-pointer">
                  View All Products <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                {MOCK_STORE_PRODUCTS.map((prod) => (
                  <div
                    key={prod.id}
                    className="bg-white rounded-xl p-3 border border-gray-200 hover:border-pink-300 hover:shadow-xs transition-all group flex flex-col justify-between"
                  >
                    <div>
                      <div className="relative rounded-lg overflow-hidden aspect-square bg-gray-50 mb-2">
                        <img
                          src={prod.image}
                          alt={prod.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          referrerPolicy="no-referrer"
                        />
                        {prod.tag && (
                          <span className="absolute top-2 left-2 bg-slate-900/90 text-white text-[9px] font-bold px-2 py-0.5 rounded-md backdrop-blur-xs">
                            {prod.tag}
                          </span>
                        )}
                      </div>

                      <span className="text-[10px] text-slate-400 block">{prod.category}</span>
                      <h4 className="text-xs font-bold text-slate-800 line-clamp-2 mt-0.5">
                        {prod.name}
                      </h4>
                    </div>

                    <div className="mt-3 pt-2 border-t border-gray-100">
                      <div className="flex items-baseline gap-1.5">
                        <span className="font-extrabold text-xs text-slate-900">
                          ৳{prod.price.toLocaleString()}
                        </span>
                        {prod.originalPrice && (
                          <span className="text-[10px] text-slate-400 line-through">
                            ৳{prod.originalPrice.toLocaleString()}
                          </span>
                        )}
                      </div>
                      <button
                        onClick={() => setCartCount(cartCount + 1)}
                        className="w-full mt-2 py-1.5 bg-gray-100 hover:bg-[rgb(236,0,140)] hover:text-white text-slate-800 text-xs font-semibold rounded-lg transition-colors cursor-pointer"
                      >
                        Add to Cart
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}
      </main>

      {/* FOOTER */}
      <footer className="bg-white border-t border-gray-200 mt-12 py-8 text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-6">
          <div>
            <span className="font-bold text-slate-900 text-sm block mb-2">Cartup Customer Care</span>
            <ul className="space-y-1.5">
              <li>
                <button onClick={() => onOpenChatWithJourney('home')} className="hover:text-[rgb(236,0,140)] cursor-pointer">
                  Help Center & Chatbot
                </button>
              </li>
              <li>
                <button onClick={() => onOpenChatWithJourney('order_related')} className="hover:text-[rgb(236,0,140)] cursor-pointer">
                  How to Buy & Track
                </button>
              </li>
              <li>
                <button onClick={() => onOpenChatWithJourney('return_refund')} className="hover:text-[rgb(236,0,140)] cursor-pointer">
                  Returns & Refunds Policy
                </button>
              </li>
              <li>
                <button onClick={() => onOpenChatWithJourney('case_tracking')} className="hover:text-[rgb(236,0,140)] cursor-pointer">
                  Check NFCR Ticket Status
                </button>
              </li>
            </ul>
          </div>

          <div>
            <span className="font-bold text-slate-900 text-sm block mb-2">Shopping with Cartup</span>
            <ul className="space-y-1.5">
              <li><a href="#" className="hover:text-[rgb(236,0,140)]">bKash & Nagad Payment</a></li>
              <li><a href="#" className="hover:text-[rgb(236,0,140)]">Credit Card EMI Facilities</a></li>
              <li><a href="#" className="hover:text-[rgb(236,0,140)]">Cartup Express Hub Locations</a></li>
              <li><a href="#" className="hover:text-[rgb(236,0,140)]">Flash Sale Discounts</a></li>
            </ul>
          </div>

          <div>
            <span className="font-bold text-slate-900 text-sm block mb-2">Support Philosophy</span>
            <p className="text-[11px] leading-relaxed text-slate-600">
              &quot;Resolve First. Escalate Last.&quot; Cartup guided self-service resolves customer issues instantly with structured order diagnostics before human agent handoff.
            </p>
          </div>

          <div>
            <span className="font-bold text-slate-900 text-sm block mb-2">Need Immediate Assistance?</span>
            <button
              onClick={() => onOpenChatWithJourney('home')}
              className="w-full py-2 bg-gradient-to-r from-[rgb(236,0,140)] to-[rgb(0,172,212)] hover:opacity-95 text-white rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 shadow-xs cursor-pointer"
            >
              <Headphones className="w-3.5 h-3.5" />
              Open Cartup Support Chat
            </button>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 mt-8 pt-4 border-t border-gray-100 flex flex-wrap items-center justify-between gap-2 text-[11px]">
          <span>© 2026 Cartup E-Commerce Ltd. All rights reserved.</span>
          <span className="font-mono text-slate-400">Environment: Production Prototype (v2.6)</span>
        </div>
      </footer>
    </div>
  );
};
