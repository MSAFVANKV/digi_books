import React from "react";
import WebSidebar from "../sidebar";
import { ShoppingCart } from "lucide-react";
import { AnimatedThemeToggler } from "@/components/ui/animated-theme-toggler";

// type Props = {}

const HeaderActions = () => {
  return (
    <div className="flex gap-3 items-center">
      {/* side bar == */}
      <div className="z-50">
        <AnimatedThemeToggler />
      </div>
      <div className="">
        <ShoppingCart />
      </div>
      <div className="">
        <WebSidebar />
      </div>
    </div>
  );
};

export default HeaderActions;
