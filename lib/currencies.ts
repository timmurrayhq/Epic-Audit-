import { CURRENCIES } from "./config";
import { CurrencyConfig } from "./types";

export function getCurrency(code: string): CurrencyConfig {
  return CURRENCIES.find((c) => c.code === code) || CURRENCIES[0];
}

export function convertFromUSD(amount: number, currencyCode: string): number {
  const currency = getCurrency(currencyCode);
  return amount * currency.rate;
}

export function formatCurrency(amount: number, currencyCode: string): string {
  const currency = getCurrency(currencyCode);
  const converted = amount * currency.rate;
  const decimals = currency.decimals ?? 2;
  const formatted = converted.toFixed(decimals);

  // Place symbol before or after based on convention
  if (currency.code === "AED" || currency.code === "SAR") {
    return `${formatted} ${currency.symbol}`;
  }
  return `${currency.symbol}${formatted}`;
}
