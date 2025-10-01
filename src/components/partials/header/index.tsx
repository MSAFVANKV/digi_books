import React from "react";
import HeaderCategory from "./header-category";
import HeaderActions from "./header-actions";

// type Props = {}

const WebHeader = () => {
  return (
    <header className="w-full  ">
      <nav className="flex items-center justify-between h-[110px]  max-w-screen-2xl mx-auto">
        {/* logo */}
        <div className="">
          <h1 className="text-5xl uppercase font-bold">DB</h1>
        </div>

        {/* category sections */}
        <HeaderCategory />

        {/* actions buttons */}
        <HeaderActions />
      </nav>
    </header>
  );
};

export default WebHeader;
