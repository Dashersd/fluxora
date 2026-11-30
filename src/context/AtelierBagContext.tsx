import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type BagItemKind = "flacon" | "sample" | "coffret";

export interface BagItem {
  key: string;
  kind: BagItemKind;
  fragranceId?: string;
  title: string;
  subtitle: string;
  unitPrice: number;
  quantity: number;
  image: string;
  imageToneClass?: string;
  engraving?: string;
  coffretVials?: string[];
}

interface AtelierBagContextValue {
  items: BagItem[];
  itemCount: number;
  subtotal: number;
  isBagOpen: boolean;
  activeBagTab: "bag" | "coffret";
  openBag: (tab?: "bag" | "coffret") => void;
  closeBag: () => void;
  setActiveBagTab: (tab: "bag" | "coffret") => void;
  addItem: (item: Omit<BagItem, "quantity">, openDrawer?: boolean) => void;
  updateQuantity: (key: string, delta: number) => void;
  removeItem: (key: string) => void;
  clearBag: () => void;
}

const STORAGE_KEY = "fluxora_atelier_bag_v1";

const AtelierBagContext = createContext<AtelierBagContextValue | null>(null);

function loadInitialItems(): BagItem[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function AtelierBagProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<BagItem[]>(loadInitialItems);
  const [isBagOpen, setIsBagOpen] = useState(false);
  const [activeBagTab, setActiveBagTab] = useState<"bag" | "coffret">("bag");

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Storage quota or private mode fallback.
    }
  }, [items]);

  const openBag = useCallback((tab: "bag" | "coffret" = "bag") => {
    setActiveBagTab(tab);
    setIsBagOpen(true);
  }, []);

  const closeBag = useCallback(() => {
    setIsBagOpen(false);
  }, []);

  const addItem = useCallback(
    (incoming: Omit<BagItem, "quantity">, shouldOpen = true) => {
      setItems((prev) => {
        const existing = prev.find((entry) => entry.key === incoming.key);
        if (existing) {
          return prev.map((entry) =>
            entry.key === incoming.key
              ? { ...entry, quantity: Math.min(9, entry.quantity + 1) }
              : entry
          );
        }
        return [...prev, { ...incoming, quantity: 1 }];
      });
      if (shouldOpen) {
        setActiveBagTab("bag");
        setIsBagOpen(true);
      }
    },
    []
  );

  const updateQuantity = useCallback((key: string, delta: number) => {
    setItems((prev) =>
      prev
        .map((entry) =>
          entry.key === key
            ? { ...entry, quantity: entry.quantity + delta }
            : entry
        )
        .filter((entry) => entry.quantity > 0)
    );
  }, []);

  const removeItem = useCallback((key: string) => {
    setItems((prev) => prev.filter((entry) => entry.key !== key));
  }, []);

  const clearBag = useCallback(() => {
    setItems([]);
  }, []);

  const itemCount = useMemo(
    () => items.reduce((sum, entry) => sum + entry.quantity, 0),
    [items]
  );

  const subtotal = useMemo(
    () => items.reduce((sum, entry) => sum + entry.unitPrice * entry.quantity, 0),
    [items]
  );

  const value = useMemo(
    () => ({
      items,
      itemCount,
      subtotal,
      isBagOpen,
      activeBagTab,
      openBag,
      closeBag,
      setActiveBagTab,
      addItem,
      updateQuantity,
      removeItem,
      clearBag,
    }),
    [
      items,
      itemCount,
      subtotal,
      isBagOpen,
      activeBagTab,
      openBag,
      closeBag,
      addItem,
      updateQuantity,
      removeItem,
      clearBag,
    ]
  );

  return (
    <AtelierBagContext.Provider value={value}>
      {children}
    </AtelierBagContext.Provider>
  );
}

export function useAtelierBag(): AtelierBagContextValue {
  const ctx = useContext(AtelierBagContext);
  if (!ctx) {
    throw new Error("useAtelierBag must be used inside AtelierBagProvider");
  }
  return ctx;
}
