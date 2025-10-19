import React, { createContext, useState, useEffect, ReactNode } from 'react';
import { marketplaceService } from '@/services/marketplace';
import type { Product, Category } from '@/types/marketplace';

interface MarketplaceContextType {
  products: Product[];
  categories: Category[];
  featuredProducts: Product[];
  loading: boolean;
  error: string | null;
  refreshProducts: () => Promise<void>;
  getProductsByCategory: (category: string) => Product[];
}

export const MarketplaceContext = createContext<MarketplaceContextType | undefined>(undefined);

export function MarketplaceProvider({ children }: { children: ReactNode }) {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadData = async () => {
    setLoading(true);
    setError(null);

    try {
      const [productsResult, categoriesResult, featuredResult] = await Promise.all([
        marketplaceService.getProducts(),
        marketplaceService.getCategories(),
        marketplaceService.getFeaturedProducts(),
      ]);

      if (productsResult.error) throw new Error(productsResult.error);
      if (categoriesResult.error) throw new Error(categoriesResult.error);
      if (featuredResult.error) throw new Error(featuredResult.error);

      setProducts(productsResult.data || []);
      setCategories(categoriesResult.data || []);
      setFeaturedProducts(featuredResult.data || []);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const refreshProducts = async () => {
    await loadData();
  };

  const getProductsByCategory = (category: string): Product[] => {
    return products.filter(p => p.category === category);
  };

  return (
    <MarketplaceContext.Provider
      value={{
        products,
        categories,
        featuredProducts,
        loading,
        error,
        refreshProducts,
        getProductsByCategory,
      }}
    >
      {children}
    </MarketplaceContext.Provider>
  );
}