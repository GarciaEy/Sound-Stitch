import { createContext, useContext, useEffect, useState } from "react";

const BagContext = createContext(null);
const BAG_KEY = "soundstitch_bag";
export const MAX_QUANTITY = 10;

function loadBag() {
  try {
    const saved = JSON.parse(localStorage.getItem(BAG_KEY));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

export function BagProvider({ children }) {
  const [items, setItems] = useState(loadBag);

  useEffect(() => {
    try {
      localStorage.setItem(BAG_KEY, JSON.stringify(items));
    } catch {}
  }, [items]);

  function addItem(product, quantity = 1) {
    setItems((current) => {
      const existing = current.find((i) => i.productId === product.id);
      if (existing) {
        return current.map((i) =>
          i.productId === product.id
            ? { ...i, quantity: Math.min(MAX_QUANTITY, i.quantity + quantity) }
            : i,
        );
      }
      return [
        ...current,
        {
          productId: product.id,
          name: product.name,
          priceCents: product.priceCents,
          image: product.image,
          quantity: Math.min(MAX_QUANTITY, quantity),
        },
      ];
    });
  }

  function setQuantity(productId, quantity) {
    setItems((current) =>
      current.map((i) =>
        i.productId === productId
          ? { ...i, quantity: Math.max(1, Math.min(MAX_QUANTITY, quantity)) }
          : i,
      ),
    );
  }

  function removeItem(productId) {
    setItems((current) => current.filter((i) => i.productId !== productId));
  }

  function clearBag() {
    setItems([]);
  }

  const count = items.reduce((sum, i) => sum + i.quantity, 0);
  const subtotalCents = items.reduce(
    (sum, i) => sum + i.priceCents * i.quantity,
    0,
  );

  return (
    <BagContext.Provider
      value={{
        items,
        count,
        subtotalCents,
        addItem,
        setQuantity,
        removeItem,
        clearBag,
      }}
    >
      {children}
    </BagContext.Provider>
  );
}

export function useBag() {
  return useContext(BagContext);
}
