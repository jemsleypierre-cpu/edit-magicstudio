// Currency configuration for US Dollar (USD)
export const CURRENCY = {
  code: "USD",
  symbol: "$",
  name: "Dollar américain",
  locale: "en-US",
};

/**
 * Format a price in US Dollars
 * @param amount - The amount to format
 * @param showSymbol - Whether to show the currency symbol (default: true)
 * @returns Formatted price string
 */
export const formatPrice = (amount: number, showSymbol: boolean = true): string => {
  const formatted = new Intl.NumberFormat("en-US", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);

  return showSymbol ? `${CURRENCY.symbol}${formatted}` : formatted;
};

/**
 * Format a price range
 * @param min - Minimum amount
 * @param max - Maximum amount
 * @returns Formatted price range string
 */
export const formatPriceRange = (min: number, max: number): string => {
  return `${formatPrice(min)} - ${formatPrice(max)}`;
};

