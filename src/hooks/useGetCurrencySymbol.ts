export const useGetCurrencySymbol = (currency: string) => {
  switch (currency) {
    case "USD":
      return "$";
    case "IDR":
      return "Rp";
    case "GBP":
      return "£";
    case "EUR":
      return "€";
    default:
      return "Rp";
  }
};
