const useGetTitleNavbar = (path: string) => {
  if (path.includes("collection")) return "Collection";
  if (path.includes("playground")) return "Playground";
  if (path.includes("buy-credits")) return "Buy Credits";
  if (!path) return "Playground";
};

export default useGetTitleNavbar;
