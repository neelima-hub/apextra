import { useState, useEffect } from 'react';

export const BASE_PRICES_USD = {
  Starter: 799,
  Growth: 1499,
  Premium: 2999,
};

export const SPECIAL_PRICES_INR = {
  Starter: 14999,
  Growth: 29999,
  Premium: 69999,
};

export interface PricingInfo {
  Starter: string;
  Growth: string;
  Premium: string;
  currency: string;
  symbol: string;
  loading: boolean;
}

export function usePricing(): PricingInfo {
  const [pricing, setPricing] = useState<PricingInfo>({
    Starter: '$799',
    Growth: '$1,499',
    Premium: '$2,999',
    currency: 'USD',
    symbol: '$',
    loading: true,
  });

  useEffect(() => {
    async function initPricing() {
      try {
        // 1. Fetch Location
        const locRes = await fetch('https://ipapi.co/json/');
        const locData = await locRes.json();
        const countryCode = locData.country_code; // 'IN', 'US', etc.
        const currency = locData.currency || 'USD';

        if (countryCode === 'IN') {
          // Special Case: India
          setPricing({
            Starter: '₹14,999',
            Growth: '₹29,999',
            Premium: '₹69,999',
            currency: 'INR',
            symbol: '₹',
            loading: false,
          });
          return;
        }

        // 2. Fetch Exchange Rates for other countries
        const rateRes = await fetch('https://api.exchangerate-api.com/v4/latest/USD');
        const rateData = await rateRes.json();
        const rate = rateData.rates[currency] || 1;

        const format = (val: number) => {
           return new Intl.NumberFormat(undefined, {
            style: 'currency',
            currency: currency,
            maximumFractionDigits: 0,
          }).format(val * rate);
        };

        setPricing({
          Starter: format(BASE_PRICES_USD.Starter),
          Growth: format(BASE_PRICES_USD.Growth),
          Premium: format(BASE_PRICES_USD.Premium),
          currency: currency,
          symbol: '', // Symbols are handled by Intl.NumberFormat
          loading: false,
        });
      } catch (error) {
        console.error('Pricing implementation error:', error);
        setPricing(prev => ({ ...prev, loading: false }));
      }
    }

    initPricing();
  }, []);

  return pricing;
}
