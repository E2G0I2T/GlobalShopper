import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface ExchangeState {
  rates: Record<string, number>;
  lastUpdated: number;
  setRates: (rates: Record<string, number>) => void;
}

export const useExchangeStore = create<ExchangeState>()(
  persist(
    (set) => ({
      rates: {},
      lastUpdated: 0,
      setRates: (rates) => set({ rates, lastUpdated: Date.now() }),
    }),
    {
      name: 'exchange-storage',
      storage: createJSONStorage(() => AsyncStorage), // MMKV 대신 사용
    }
  )
);