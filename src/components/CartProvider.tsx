"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { useRouter } from "next/navigation";

export interface CartAddOn {
  id: string;
  title: string;
  detail: string;
}

/** Add-ons are drawn from real skills and case studies, nothing invented. */
export const CART_ADD_ONS: CartAddOn[] = [
  {
    id: "checkout",
    title: "Shopify Plus checkout engineering",
    detail: "Custom checkout flows, BOPIS and compliance steps",
  },
  {
    id: "cro",
    title: "Conversion optimisation",
    detail: "PDP, cart and bundle experiences built around purchase decisions",
  },
  {
    id: "drops",
    title: "High-traffic drop architecture",
    detail: "Fair, validated FCFS and raffle launches",
  },
  {
    id: "agentic",
    title: "Agentic commerce (Shopify UCP)",
    detail: "AI-agent discovery through to checkout",
  },
  {
    id: "leadership",
    title: "Frontend team leadership",
    detail: "Mentoring, code review standards and delivery ownership",
  },
];

interface CartContextValue {
  open: boolean;
  openCart: () => void;
  closeCart: () => void;
  baseInCart: boolean;
  addBase: () => void;
  removeBase: () => void;
  addOnIds: string[];
  toggleAddOn: (id: string) => void;
  itemCount: number;
  /** Pre-written message handed to the contact form on checkout. */
  checkoutMessage: string;
  /** Increments on every checkout so the form knows when to pre-fill. */
  checkoutSeq: number;
  checkout: () => void;
}

const CartContext = createContext<CartContextValue | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [baseInCart, setBaseInCart] = useState(false);
  const [addOnIds, setAddOnIds] = useState<string[]>([]);
  const [checkoutMessage, setCheckoutMessage] = useState("");
  const [checkoutSeq, setCheckoutSeq] = useState(0);

  const openCart = useCallback(() => setOpen(true), []);
  const closeCart = useCallback(() => setOpen(false), []);

  const addBase = useCallback(() => {
    setBaseInCart(true);
    setOpen(true);
  }, []);

  const removeBase = useCallback(() => setBaseInCart(false), []);

  const toggleAddOn = useCallback((id: string) => {
    setAddOnIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  }, []);

  const checkout = useCallback(() => {
    const picks = CART_ADD_ONS.filter((a) => addOnIds.includes(a.id)).map((a) => a.title);
    const lines = ["Hi Manu, I'd like to talk about working together."];
    if (picks.length > 0) {
      lines.push("", "Areas I'm interested in:", ...picks.map((p) => `• ${p}`));
    }
    lines.push("", "What I'm working on: ");

    setCheckoutMessage(lines.join("\n"));
    setCheckoutSeq((n) => n + 1);
    setOpen(false);

    // Works from the homepage and from case-study pages.
    if (window.location.pathname === "/") {
      document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
    } else {
      router.push("/#contact");
    }
  }, [addOnIds, router]);

  const itemCount = (baseInCart ? 1 : 0) + addOnIds.length;

  const value = useMemo<CartContextValue>(
    () => ({
      open,
      openCart,
      closeCart,
      baseInCart,
      addBase,
      removeBase,
      addOnIds,
      toggleAddOn,
      itemCount,
      checkoutMessage,
      checkoutSeq,
      checkout,
    }),
    [
      open,
      openCart,
      closeCart,
      baseInCart,
      addBase,
      removeBase,
      addOnIds,
      toggleAddOn,
      itemCount,
      checkoutMessage,
      checkoutSeq,
      checkout,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}
