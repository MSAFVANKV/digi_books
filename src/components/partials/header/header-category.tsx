import { SafeLink } from "@/components/global/SafeLink.tsx";
import React from "react";

// type Props = {}

const HeaderCategory = () => {
  const pages = [
    { name: "Home", href: "/" },
    { name: "Bazar", href: "/bazar" },
    { name: "Goners", href: "/goners" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <div>
      <ul className="flex items-center gap-3">
        {pages.map((page, index) => (
          <SafeLink href={page.href} key={index} className="text-sm">
            {page.name}
          </SafeLink>
        ))}
      </ul>
    </div>
  );
};

export default HeaderCategory;
