"use client";
import { Menu, X } from "lucide-react";
import React, { useState } from "react";
import SidebarList from "./sidebar-list";
import classNames from "classnames";

// type Props = {}

const WebSidebar = () => {
  const [open, setOpen] = useState(false);
  return (
    <div className="flex items-center">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-label="Open Menu"
        className="cursor-pointer"
      >
        <Menu />
      </button>

      {/* side bar sheet start here ========
===================================== */}
      <div
        className={classNames(
          "fixed top-0 right-0 w-[500px] p-5 h-full bg-white shadow-lg transform transition-transform duration-300 ease-in-out z-50",
          {
            "translate-x-full": !open,
            "translate-x-0": open,
          }
        )}
      >
        <button
          type="button"
          onClick={() => setOpen(false)}
          aria-label="Close Menu"
          className="float-end cursor-pointer"
        >
          <X />
        </button>

        <SidebarList />
      </div>
    </div>
  );
};

export default WebSidebar;
