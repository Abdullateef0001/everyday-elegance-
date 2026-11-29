import React, { useState, useMemo } from 'react';
import {
  ArrowLeft,
  Check,
  Clock,
  CreditCard,
  MessageCircle,
  Pencil,
  RotateCcw,
  Store,
  XCircle,
  AlertCircle,
  Share2,
} from 'lucide-react';
import { formatNaira, type WhatsAppOrder, type OrderStatus } from '../data/storefronts';
import type { PageRoute } from './Navbar';
import type { ContactSettings } from './ContactSettingsModal';

interface OwnerConfirmViewProps {
  orders: WhatsAppOrder[];
  latestOrderId: string | null;
  onUpdateOrderStatus: (orderId: string, nextStatus: OrderStatus) => void;
  onNavigate: (route: PageRoute) => void;
  contactSettings: ContactSettings;
  onOpenContactSettings: () => void;
  onShareStorefront: () => void;
}

export const OwnerConfirmView: React.FC<OwnerConfirmViewProps> = ({
  orders,
  latestOrderId,
  onUpdateOrderStatus,
  onNavigate,
  contactSettings,
  onOpenContactSettings,
  onShareStorefront,
}) => {
  const [undoToast, setUndoToast] = useState<{
    orderId: string;
    orderNumber: string;
    previousStatus: OrderStatus;
  } | null>(null);
  const [paymentSuccessOrder, setPaymentSuccessOrder] = useState<WhatsAppOrder | null>(null);
  const [filterStatus, setFilterStatus] = useState<'all' | 'pending' | 'confirmed'>('all');

  const summary = useMemo(() => {
    const activeOrders = orders.filter((o) => o.status !== 'declined');
    const confirmedOrPaid = activeOrders.filter(
      (o) => o.status === 'confirmed' || o.status === 'paid'
    );
    const pendingCount = activeOrders.filter((o) => o.status === 'pending').length;
    const totalSalesNaira = confirmedOrPaid.reduce(
      (sum, o) => sum + (o.totalNaira ?? 0),
      0
    );
    return {
      totalSalesNaira,
      confirmedCount: confirmedOrPaid.length,
      pendingCount,
    };
  }, [orders]);

  const visibleOrders = useMemo(() => {
    if (filterStatus === 'pending') {
      return orders.filter((o) => o.status === 'pending');
    }
    if (filterStatus === 'confirmed') {
      return orders.filter((o) => o.status === 'confirmed' || o.status === 'paid');
    }
    return orders;
  }, [orders, filterStatus]);

  const handleConfirmOrder = (order: WhatsAppOrder) => {
    onUpdateOrderStatus(order.id, 'confirmed');
    if (undoToast?.orderId === order.id) {
      setUndoToast(null);
    }
  };

  const handleMarkPaid = (order: WhatsAppOrder) => {
    onUpdateOrderStatus(order.id, 'paid');
    setPaymentSuccessOrder({ ...order, status: 'paid' });
  };

  const handleDeclineOrder = (order: WhatsAppOrder) => {
    const prev = order.status;
    onUpdateOrderStatus(order.id, 'declined');
    setUndoToast({
      orderId: order.id,
      orderNumber: order.orderNumber,
      previousStatus: prev,
    });
  };

  const handleUndoDecline = () => {
    if (!undoToast) return;
    onUpdateOrderStatus(undoToast.orderId, undoToast.previousStatus);
    setUndoToast(null);
  };

  return (
    <main className="max-w-[1280px] mx-auto px-4 sm:px-6 pt-6 sm:pt-10 pb-14 space-y-6 animate-rise">
      {/* Top breadcrumb */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => onNavigate('explore')}
          className="min-h-[44px] inline-flex items-center gap-2 text-[15px] font-semibold text-[#18181B] hover:text-[#E8722C] cursor-pointer"
        >
          <ArrowLeft size={20} strokeWidth={2.25} aria-hidden="true" />
          <span>Back to explore products</span>
        </button>

        <p className="text-sm text-[#52525B] tabular-nums">
          Step 5 of 5 · Business owner confirms order
        </p>
      </div>

      {/* Payment Success Screen (when "Pay" / "Mark paid" is clicked) */}
      {paymentSuccessOrder && (
        <section
          role="status"
          aria-live="polite"
          className="rounded-[22px] border-[2.5px] border-[#14261D] bg-white p-6 sm:p-8 shadow-level-2 space-y-4"
        >
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-[14px] border-2 border-[#14261D] bg-[#FAFAF9] flex items-center justify-center shrink-0">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M5 13l4 4L19 7"
                  stroke="#E8722C"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="animate-check-draw"
                />
              </svg>
            </div>
            <div className="space-y-1">
              <p className="text-sm font-semibold text-[#E8722C]">Payment confirmed</p>
              <h2 className="font-display font-extrabold text-[22px] sm:text-[25px] text-[#18181B]">
                Order #{paymentSuccessOrder.orderNumber} paid
                {paymentSuccessOrder.totalNaira !== null
                  ? ` — ${formatNaira(paymentSuccessOrder.totalNaira)}`
                  : ''}
              </h2>
              <p className="text-[16px] text-[#52525B]">
                Recorded for {paymentSuccessOrder.businessName}. {paymentSuccessOrder.customerName} can now receive dispatch confirmation on WhatsApp.
              </p>
            </div>
          </div>
          <div className="pt-2">
            <button
              type="button"
              onClick={() => setPaymentSuccessOrder(null)}
              className="interactive-btn min-h-[44px] px-5 py-2.5 rounded-[14px] border-2 border-[#14261D] bg-[#FAFAF9] text-sm font-semibold text-[#18181B] cursor-pointer"
            >
              Return to Today&apos;s Sales list
            </button>
          </div>
        </section>
      )}

      {/* Header + One-Tap Today's Sales KPI Strip */}
      <section className="rounded-[22px] border-[2.5px] border-[#14261D] bg-white p-5 sm:p-6 shadow-level-1 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="space-y-1.5 max-w-[60ch]">
            <p className="text-sm font-semibold text-[#E8722C]">
              One-tap sales ledger
            </p>
            <h1 className="font-display font-extrabold text-[clamp(1.75rem,3.5vw,2.5rem)] text-[#18181B] text-balance">
              Know what sold today, in one tap
            </h1>
            <p className="text-[16px] text-[#52525B]">
              Review incoming WhatsApp orders below, confirm stock in one tap, or mark a transfer paid to update today&apos;s total.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onShareStorefront}
              className="interactive-btn inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-[14px] border-2 border-[#14261D] bg-[#E8722C] text-[#FAFAF9] font-semibold text-sm shadow-level-1 whitespace-nowrap cursor-pointer"
            >
              <Share2 size={16} strokeWidth={2.25} aria-hidden="true" />
              <span>Share shop link</span>
            </button>

            <button
              type="button"
              onClick={onOpenContactSettings}
              className="interactive-btn inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-[14px] border-2 border-[#14261D] bg-[#FAFAF9] text-[#18181B] font-semibold text-sm shadow-level-1 whitespace-nowrap cursor-pointer"
            >
              <Pencil size={16} strokeWidth={2.25} aria-hidden="true" />
              <span>Edit WhatsApp ({contactSettings.whatsappDisplay})</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('explore')}
              className="interactive-btn inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-[14px] border-[2.5px] border-[#14261D] bg-white text-[#18181B] font-semibold text-[15px] shadow-level-1 whitespace-nowrap cursor-pointer"
            >
              <Store size={18} strokeWidth={2.25} aria-hidden="true" />
              <span>Place another test order</span>
            </button>
          </div>
        </div>

        {/* 3-card tabular KPI strip */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
          <div className="rounded-[14px] border-2 border-[#14261D] bg-[#FAFAF9] p-4 space-y-1">
            <p className="text-sm font-medium text-[#52525B]">Confirmed sales today</p>
            <p className="font-display font-extrabold text-[28px] text-[#18181B] tabular-nums">
              {formatNaira(summary.totalSalesNaira)}
            </p>
          </div>
          <div className="rounded-[14px] border-2 border-[#14261D] bg-[#FAFAF9] p-4 space-y-1">
            <p className="text-sm font-medium text-[#52525B]">Orders confirmed</p>
            <p className="font-display font-extrabold text-[28px] text-[#18181B] tabular-nums">
              {summary.confirmedCount}
            </p>
          </div>
          <div className="rounded-[14px] border-2 border-[#14261D] bg-[#FAFAF9] p-4 space-y-1">
            <p className="text-sm font-medium text-[#52525B]">Waiting on confirmation</p>
            <p className="font-display font-extrabold text-[28px] text-[#E8722C] tabular-nums">
              {summary.pendingCount}
            </p>
          </div>
        </div>

        {/* Filter tabs */}
        <div className="pt-3 border-t border-[#14261D]/15 flex flex-wrap items-center gap-2" role="group" aria-label="Filter orders by status">
          {(
            [
              { id: 'all', label: `All today (${orders.length})` },
              { id: 'pending', label: `Pending (${summary.pendingCount})` },
              { id: 'confirmed', label: `Confirmed & paid (${summary.confirmedCount})` },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilterStatus(tab.id)}
              className={`min-h-[44px] px-4 py-2 rounded-[14px] border-2 text-sm font-semibold whitespace-nowrap cursor-pointer transition-colors ${
                filterStatus === tab.id
                  ? 'border-[#14261D] bg-[#18181B] text-white'
                  : 'border-[#14261D]/25 bg-[#FAFAF9] text-[#18181B] hover:border-[#14261D]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </section>

      {/* Incoming WhatsApp Order Queue */}
      {visibleOrders.length === 0 ? (
        <section className="rounded-[22px] border-[2.5px] border-[#14261D] bg-white p-6 sm:p-10 shadow-level-1 text-center space-y-4 max-w-xl mx-auto">
          <h2 className="font-display font-extrabold text-[22px] text-[#18181B]">
            No orders in this view yet
          </h2>
          <p className="text-[16px] text-[#52525B]">
            Pick any product or service in Explore and send a WhatsApp order to watch it arrive here for confirmation.
          </p>
          <button
            type="button"
            onClick={() => onNavigate('explore')}
            className="interactive-btn inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-[14px] border-[2.5px] border-[#14261D] bg-[#E8722C] text-[#FAFAF9] font-semibold cursor-pointer"
          >
            Browse products &amp; services
          </button>
        </section>
      ) : (
        <section aria-label="Today's WhatsApp orders" className="space-y-4">
          {visibleOrders.map((order) => {
            const isNewest = order.id === latestOrderId;

            return (
              <article
                key={order.id}
                className={`rounded-[22px] border-[2.5px] border-[#14261D] bg-white p-5 sm:p-6 ${
                  isNewest ? 'shadow-level-2' : 'shadow-level-1'
                } flex flex-col lg:flex-row lg:items-center justify-between gap-5`}
              >
                <div className="space-y-2 max-w-[62ch]">
                  {/* Clean unboxed metadata */}
                  <div className="flex flex-wrap items-center gap-2 text-sm text-[#52525B] tabular-nums">
                    <span className="font-semibold text-[#18181B]">
                      #{order.orderNumber}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{order.businessName}</span>
                    <span aria-hidden="true">·</span>
                    <span>{order.createdAt}</span>
                    {isNewest && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="font-semibold text-[#E8722C]">Just sent</span>
                      </>
                    )}
                  </div>

                  <h2 className="font-display font-extrabold text-[20px] sm:text-[22px] text-[#18181B]">
                    {order.quantity}x {order.itemName}
                  </h2>

                  <p className="text-[15px] text-[#52525B]">
                    Buyer: <span className="font-medium text-[#18181B]">{order.customerName}</span>
                    {order.deliveryNote ? ` · ${order.deliveryNote}` : ''}
                  </p>

                  {/* Explicit status with icon + label (never colour alone) */}
                  <div className="pt-1 flex items-center gap-2 text-sm font-semibold text-[#18181B]">
                    {order.status === 'pending' && (
                      <>
                        <Clock size={18} strokeWidth={2.25} className="text-[#E8722C]" aria-hidden="true" />
                        <span>Waiting for {order.ownerName} to confirm</span>
                      </>
                    )}
                    {order.status === 'confirmed' && (
                      <>
                        <Check size={18} strokeWidth={2.25} className="text-[#E8722C]" aria-hidden="true" />
                        <span>Confirmed by {order.ownerName} · Ready for payment</span>
                      </>
                    )}
                    {order.status === 'paid' && (
                      <>
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                          <path
                            d="M5 13l4 4L19 7"
                            stroke="#E8722C"
                            strokeWidth="2.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="animate-check-draw"
                          />
                        </svg>
                        <span>Paid &amp; confirmed · Added to today&apos;s sales</span>
                      </>
                    )}
                    {order.status === 'declined' && (
                      <>
                        <AlertCircle size={18} strokeWidth={2.25} className="text-[#52525B]" aria-hidden="true" />
                        <span className="text-[#52525B]">Declined / marked unavailable</span>
                      </>
                    )}
                  </div>
                </div>

                {/* Right price & owner actions */}
                <div className="flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end justify-between gap-3 shrink-0">
                  <div className="lg:text-right">
                    <p className="font-display font-extrabold text-[24px] text-[#18181B] tabular-nums">
                      {order.totalNaira !== null
                        ? formatNaira(order.totalNaira)
                        : 'Custom quote'}
                    </p>
                    <p className="text-xs text-[#52525B]">{order.kindLabel}</p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5">
                    {order.status === 'pending' && (
                      <>
                        <button
                          type="button"
                          onClick={() => handleConfirmOrder(order)}
                          className="interactive-btn inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 rounded-[14px] border-[2.5px] border-[#14261D] bg-[#E8722C] hover:bg-[#D4611F] text-[#FAFAF9] font-semibold text-sm shadow-level-1 whitespace-nowrap cursor-pointer"
                        >
                          <Check size={18} strokeWidth={2.25} aria-hidden="true" />
                          <span>Confirm order</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeclineOrder(order)}
                          className="interactive-btn inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2 rounded-[14px] border-2 border-[#14261D] bg-white text-[#18181B] font-semibold text-sm whitespace-nowrap cursor-pointer"
                        >
                          <XCircle size={18} strokeWidth={2.25} aria-hidden="true" />
                          <span>Decline</span>
                        </button>
                      </>
                    )}

                    {order.status === 'confirmed' && (
                      <>
                        <button
                          type="button"
                          onClick={() => handleMarkPaid(order)}
                          className="interactive-btn inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 rounded-[14px] border-[2.5px] border-[#14261D] bg-[#E8722C] hover:bg-[#D4611F] text-[#FAFAF9] font-semibold text-sm shadow-level-1 whitespace-nowrap cursor-pointer"
                        >
                          <CreditCard size={18} strokeWidth={2.25} aria-hidden="true" />
                          <span>Pay / Mark paid</span>
                        </button>
                        <a
                          href={`https://wa.me/?text=${encodeURIComponent(
                            `Order #${order.orderNumber} confirmed by ${order.ownerName} (${order.businessName}) for ${order.quantity}x ${order.itemName}.`
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="interactive-btn inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2 rounded-[14px] border-2 border-[#14261D] bg-white text-[#18181B] font-semibold text-sm whitespace-nowrap"
                        >
                          <MessageCircle size={18} strokeWidth={2.25} aria-hidden="true" />
                          <span>Send reply</span>
                        </a>
                      </>
                    )}

                    {order.status === 'declined' && (
                      <button
                        type="button"
                        onClick={() => onUpdateOrderStatus(order.id, 'pending')}
                        className="interactive-btn inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2 rounded-[14px] border-2 border-[#14261D] bg-white text-[#18181B] font-semibold text-sm whitespace-nowrap cursor-pointer"
                      >
                        <RotateCcw size={16} strokeWidth={2.25} aria-hidden="true" />
                        <span>Restore order</span>
                      </button>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </section>
      )}

      {/* Undo Toast for Destructive Decline Action */}
      {undoToast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 rounded-[14px] border-[2.5px] border-[#14261D] bg-[#18181B] text-white px-4 py-3 shadow-level-2 flex items-center gap-4 animate-rise"
        >
          <span className="text-sm font-medium">
            Order #{undoToast.orderNumber} declined
          </span>
          <button
            type="button"
            onClick={handleUndoDecline}
            className="min-h-[40px] px-3 py-1 rounded-[10px] bg-[#E8722C] text-[#FAFAF9] text-sm font-semibold inline-flex items-center gap-1.5 cursor-pointer"
          >
            <RotateCcw size={14} strokeWidth={2.25} aria-hidden="true" />
            <span>Undo</span>
          </button>
        </div>
      )}
    </main>
  );
};
