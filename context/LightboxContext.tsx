import React, { createContext, useContext, useState, useCallback } from 'react';

export interface PortfolioItem {
  id: string;
  src: string;
  alt: string;
  title: string;
  category: string;
  description?: string;
  year?: string;
  client?: string;
}

interface LightboxContextType {
  isOpen: boolean;
  currentItem: PortfolioItem | null;
  items: PortfolioItem[];
  currentIndex: number;
  openLightbox: (item: PortfolioItem, allItems?: PortfolioItem[]) => void;
  closeLightbox: () => void;
  nextItem: () => void;
  prevItem: () => void;
  goToItem: (index: number) => void;
}

const LightboxContext = createContext<LightboxContextType | undefined>(undefined);

export const LightboxProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [items, setItems] = useState<PortfolioItem[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  const currentItem = items[currentIndex] || null;

  const openLightbox = useCallback((item: PortfolioItem, allItems?: PortfolioItem[]) => {
    const itemsList = allItems || [item];
    const index = itemsList.findIndex(i => i.id === item.id);

    setItems(itemsList);
    setCurrentIndex(index >= 0 ? index : 0);
    setIsOpen(true);

    // Prevent body scroll
    document.body.style.overflow = 'hidden';
  }, []);

  const closeLightbox = useCallback(() => {
    setIsOpen(false);
    document.body.style.overflow = '';
  }, []);

  const nextItem = useCallback(() => {
    setCurrentIndex(prev => (prev + 1) % items.length);
  }, [items.length]);

  const prevItem = useCallback(() => {
    setCurrentIndex(prev => (prev - 1 + items.length) % items.length);
  }, [items.length]);

  const goToItem = useCallback((index: number) => {
    if (index >= 0 && index < items.length) {
      setCurrentIndex(index);
    }
  }, [items.length]);

  return (
    <LightboxContext.Provider
      value={{
        isOpen,
        currentItem,
        items,
        currentIndex,
        openLightbox,
        closeLightbox,
        nextItem,
        prevItem,
        goToItem,
      }}
    >
      {children}
    </LightboxContext.Provider>
  );
};

export const useLightbox = (): LightboxContextType => {
  const context = useContext(LightboxContext);
  if (context === undefined) {
    throw new Error('useLightbox must be used within a LightboxProvider');
  }
  return context;
};

export default LightboxContext;
