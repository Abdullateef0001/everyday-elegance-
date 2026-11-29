import { useState, useEffect } from 'react';
import { Navbar, type PageRoute } from './components/Navbar';
import { SplashHome } from './components/SplashHome';
import { ExploreCatalog } from './components/ExploreCatalog';
import { ProductDetailView } from './components/ProductDetailView';
import { OwnerConfirmView } from './components/OwnerConfirmView';
import {
  ContactEnquiryView,
  type SavedOfflineEnquiry,
} from './components/ContactEnquiryView';
import {
  ContactSettingsModal,
  DEFAULT_CONTACT_SETTINGS,
  type ContactSettings,
} from './components/ContactSettingsModal';
import { ShareModal, type ShareTarget } from './components/ShareModal';
import { Footer } from './components/Footer';
import {
  BUSINESSES,
  CATALOG_ITEMS,
  INITIAL_TODAY_ORDERS,
  formatNaira,
  type CatalogItem,
  type OrderStatus,
  type WhatsAppOrder,
} from './data/storefronts';

const OFFLINE_STORAGE_KEY = 'everyday_elegance_offline_enquiries_v1';
const CONTACT_SETTINGS_KEY = 'everyday_elegance_contact_settings_v1';

function getBaseShareOrigin(): string {
  if (typeof window !== 'undefined' && window.location?.origin) {
    return window.location.origin;
  }
  return 'https://everydayelegance.ng';
}

function resolveInitialRoute(): {
  route: PageRoute;
  shopId: string;
  item: CatalogItem;
} {
  if (typeof window === 'undefined') {
    return { route: 'home', shopId: 'all', item: CATALOG_ITEMS[0] };
  }
  const params = new URLSearchParams(window.location.search);
  const path = window.location.pathname.replace(/\/+$/, '') || '/';

  const itemParam = params.get('item');
  if (itemParam) {
    return {
      route: 'detail',
      shopId: params.get('shop') || 'all',
      item: CATALOG_ITEMS.find((i) => i.id === itemParam) ?? CATALOG_ITEMS[0],
    };
  }

  if (path.startsWith('/item/')) {
    const slug = decodeURIComponent(path.slice('/item/'.length));
    return {
      route: 'detail',
      shopId: 'all',
      item: CATALOG_ITEMS.find((i) => i.id === slug) ?? CATALOG_ITEMS[0],
    };
  }

  const shopParam = params.get('shop');
  if (shopParam || path === '/explore') {
    return {
      route: 'explore',
      shopId: shopParam || 'all',
      item: CATALOG_ITEMS[0],
    };
  }

  if (path === '/orders') {
    return { route: 'orders', shopId: 'all', item: CATALOG_ITEMS[0] };
  }

  if (path === '/contact') {
    return { route: 'contact', shopId: 'all', item: CATALOG_ITEMS[0] };
  }

  return { route: 'home', shopId: 'all', item: CATALOG_ITEMS[0] };
}

export default function App() {
  const initial = resolveInitialRoute();
  const [route, setRoute] = useState<PageRoute>(initial.route);
  const [selectedBusinessId, setSelectedBusinessId] = useState<string>(initial.shopId);
  const [selectedItem, setSelectedItem] = useState<CatalogItem>(initial.item);

  const [orders, setOrders] = useState<WhatsAppOrder[]>(INITIAL_TODAY_ORDERS);
  const [latestOrderId, setLatestOrderId] = useState<string | null>(null);
  const [contactModalOpen, setContactModalOpen] = useState(false);
  const [shareTarget, setShareTarget] = useState<ShareTarget | null>(null);
  const [contactSettings, setContactSettings] = useState<ContactSettings>(() => {
    try {
      const raw = localStorage.getItem(CONTACT_SETTINGS_KEY);
      return raw ? (JSON.parse(raw) as ContactSettings) : DEFAULT_CONTACT_SETTINGS;
    } catch {
      return DEFAULT_CONTACT_SETTINGS;
    }
  });
  const [contactPrefill, setContactPrefill] = useState<{
    itemName?: string;
    businessName?: string;
  }>({});
  const [isBrowserOffline, setIsBrowserOffline] = useState<boolean>(
    typeof navigator !== 'undefined' ? !navigator.onLine : false
  );
  const [savedDrafts, setSavedDrafts] = useState<SavedOfflineEnquiry[]>(() => {
    try {
      const raw = localStorage.getItem(OFFLINE_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as SavedOfflineEnquiry[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    const handleOnline = () => setIsBrowserOffline(false);
    const handleOffline = () => setIsBrowserOffline(true);
    const handlePopState = () => {
      const next = resolveInitialRoute();
      setRoute(next.route);
      setSelectedBusinessId(next.shopId);
      setSelectedItem(next.item);
    };
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    window.addEventListener('popstate', handlePopState);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
      window.removeEventListener('popstate', handlePopState);
    };
  }, []);

  const persistDrafts = (next: SavedOfflineEnquiry[]) => {
    setSavedDrafts(next);
    try {
      localStorage.setItem(OFFLINE_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota issues in restricted browsers
    }
  };

  const handleSaveContactSettings = (next: ContactSettings) => {
    setContactSettings(next);
    try {
      localStorage.setItem(CONTACT_SETTINGS_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota issues
    }
  };

  const navigateTo = (nextRoute: PageRoute, sectionId?: string, itemOverride?: CatalogItem) => {
    setRoute(nextRoute);
    if (nextRoute !== 'contact') {
      setContactPrefill({});
    }

    try {
      const targetUrl =
        nextRoute === 'home'
          ? '/'
          : nextRoute === 'explore'
          ? '/explore'
          : nextRoute === 'orders'
          ? '/orders'
          : nextRoute === 'contact'
          ? '/contact'
          : `/item/${encodeURIComponent((itemOverride ?? selectedItem).id)}`;
      if (window.location.pathname !== targetUrl) {
        window.history.pushState({}, '', targetUrl);
      }
    } catch {
      // Ignore history errors in restricted sandboxes
    }

    if (sectionId) {
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 40);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleExploreAll = (businessId?: string) => {
    if (businessId) {
      setSelectedBusinessId(businessId);
    }
    navigateTo('explore');
  };

  const handleSelectItem = (item: CatalogItem) => {
    setSelectedItem(item);
    navigateTo('detail', undefined, item);
  };

  const handleContactWithItem = (itemName: string, businessName: string) => {
    setContactPrefill({ itemName, businessName });
    navigateTo('contact');
  };

  const handleSaveOfflineOrderDraft = (draft: {
    itemName: string;
    businessName: string;
    message: string;
  }) => {
    const entry: SavedOfflineEnquiry = {
      id: `draft-${Date.now()}`,
      name: 'WhatsApp order draft',
      contact: 'WhatsApp',
      businessName: draft.businessName,
      message: draft.message,
      createdAt: new Date().toLocaleTimeString('en-NG', {
        hour: '2-digit',
        minute: '2-digit',
      }),
    };
    persistDrafts([entry, ...savedDrafts]);
  };

  const handleSubmitWhatsAppOrder = ({
    item,
    quantity,
    customerName,
    deliveryNote,
  }: {
    item: CatalogItem;
    quantity: number;
    customerName: string;
    deliveryNote: string;
  }) => {
    const biz = BUSINESSES.find((b) => b.id === item.businessId) ?? BUSINESSES[0];
    const orderNum = `EE-${104 + orders.length - INITIAL_TODAY_ORDERS.length}`;
    const newOrder: WhatsAppOrder = {
      id: `ord-${Date.now()}`,
      orderNumber: orderNum,
      businessId: biz.id,
      businessName: biz.name,
      ownerName: biz.ownerName,
      itemName: item.name,
      quantity,
      totalNaira: item.priceNaira !== null ? item.priceNaira * quantity : null,
      customerName,
      deliveryNote,
      createdAt: new Date().toLocaleTimeString('en-NG', {
        hour: '2-digit',
        minute: '2-digit',
      }),
      status: 'pending',
      kindLabel: !item.available
        ? 'Restock alert request'
        : item.priceNaira === null
        ? 'Quote request'
        : 'WhatsApp order',
    };

    setOrders((prev) => [newOrder, ...prev]);
    setLatestOrderId(newOrder.id);
    navigateTo('orders');
  };

  const handleUpdateOrderStatus = (orderId: string, nextStatus: OrderStatus) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status: nextStatus } : o))
    );
  };

  const openShareSite = (businessId = 'all') => {
    const origin = getBaseShareOrigin();
    const biz = BUSINESSES.find((b) => b.id === businessId);
    const url = biz ? `${origin}/?shop=${encodeURIComponent(biz.id)}` : origin;
    setShareTarget({
      title: biz ? `Share ${biz.name}` : 'Share Everyday Elegance',
      subtitle: biz
        ? `${biz.category} · ${biz.neighbourhood}`
        : 'Osogbo, Osun State · Products, Naira prices & WhatsApp ordering',
      url,
      whatsappText: biz
        ? `Shop ${biz.name} (${biz.neighbourhood}) on Everyday Elegance — view photos, Naira prices, and order in one tap:`
        : 'Shop Everyday Elegance in Osogbo — browse products, Naira prices, and order in one tap on WhatsApp:',
    });
  };

  const openShareItem = (item: CatalogItem) => {
    const origin = getBaseShareOrigin();
    const biz = BUSINESSES.find((b) => b.id === item.businessId);
    const priceText =
      item.priceNaira !== null ? formatNaira(item.priceNaira) : 'Price on request';
    setShareTarget({
      title: `Share "${item.name}"`,
      subtitle: `${biz?.name ?? 'Everyday Elegance'} · ${priceText}`,
      url: `${origin}/?item=${encodeURIComponent(item.id)}`,
      whatsappText: `Check out ${item.name} (${priceText}) from ${
        biz?.name ?? 'Everyday Elegance'
      } on Everyday Elegance:`,
    });
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar currentRoute={route} onNavigate={navigateTo} />

      <div className="flex-1">
        {route === 'home' && (
          <SplashHome
            onExploreAll={handleExploreAll}
            onNavigate={navigateTo}
            contactSettings={contactSettings}
          />
        )}

        {route === 'explore' && (
          <ExploreCatalog
            selectedBusinessId={selectedBusinessId}
            onSelectBusiness={setSelectedBusinessId}
            onSelectItem={handleSelectItem}
            onNavigate={navigateTo}
            isBrowserOffline={isBrowserOffline}
            contactSettings={contactSettings}
            onShareShop={openShareSite}
          />
        )}

        {route === 'detail' && (
          <ProductDetailView
            item={selectedItem}
            onBackToExplore={() => navigateTo('explore')}
            onContactWithItem={handleContactWithItem}
            onNavigate={navigateTo}
            isBrowserOffline={isBrowserOffline}
            contactSettings={contactSettings}
            onSaveOfflineDraft={handleSaveOfflineOrderDraft}
            onSubmitWhatsAppOrder={handleSubmitWhatsAppOrder}
            onShareItem={openShareItem}
          />
        )}

        {route === 'orders' && (
          <OwnerConfirmView
            orders={orders}
            latestOrderId={latestOrderId}
            onUpdateOrderStatus={handleUpdateOrderStatus}
            onNavigate={navigateTo}
            contactSettings={contactSettings}
            onOpenContactSettings={() => setContactModalOpen(true)}
            onShareStorefront={() => openShareSite(selectedBusinessId)}
          />
        )}

        {route === 'contact' && (
          <ContactEnquiryView
            prefillItemName={contactPrefill.itemName}
            prefillBusinessName={contactPrefill.businessName}
            onBackToExplore={() => navigateTo('explore')}
            isBrowserOffline={isBrowserOffline}
            contactSettings={contactSettings}
            savedDrafts={savedDrafts}
            onSaveDraft={(d) => persistDrafts([d, ...savedDrafts])}
            onRemoveDraft={(id) =>
              persistDrafts(savedDrafts.filter((d) => d.id !== id))
            }
          />
        )}
      </div>

      <Footer
        onNavigate={navigateTo}
        contactSettings={contactSettings}
        onOpenContactSettings={() => setContactModalOpen(true)}
        onShareSite={() => openShareSite('all')}
      />

      <ContactSettingsModal
        isOpen={contactModalOpen}
        currentSettings={contactSettings}
        onClose={() => setContactModalOpen(false)}
        onSave={handleSaveContactSettings}
      />

      <ShareModal target={shareTarget} onClose={() => setShareTarget(null)} />
    </div>
  );
}
