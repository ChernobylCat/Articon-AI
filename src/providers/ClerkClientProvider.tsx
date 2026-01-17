import React, { ReactNode } from "react";
import { ClerkProvider } from "@clerk/nextjs";

const ClerkClientProvider = ({ children }: { children: ReactNode }) => {
  return (
    <ClerkProvider
      afterSignOutUrl={"/"}
      appearance={{
        layout: {
          logoImageUrl: "/img/logo/Croissant.svg",
        },
      }}
    >
      {children}
    </ClerkProvider>
  );
};

export default ClerkClientProvider;
