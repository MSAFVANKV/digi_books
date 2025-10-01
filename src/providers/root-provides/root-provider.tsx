import WebFooter from "@/components/partials/footer";
import WebHeader from "@/components/partials/header";
import React from "react";

type Props = {
  children: React.ReactNode;
};

const RootProvider = ({ children }: Props) => {
  return (
    <main className="2xl:px-0 lg:px-5 sm:px-3 px-1">
      <WebHeader />
      <div>{children}</div>
      <WebFooter />
    </main>
  );
};

export default RootProvider;
