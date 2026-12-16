"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

export default function CopyButtons() {
  const path = usePathname();
  useEffect(() => {
    const added = Array.from(document.querySelectorAll<HTMLElement>(".docs .code")).map((block) => {
      const button = document.createElement("button");
      button.textContent = "Copy";
      button.onclick = () =>
        navigator.clipboard.writeText(block.querySelector("code")!.textContent ?? "").then(() => {
          button.textContent = "Copied";
          setTimeout(() => (button.textContent = "Copy"), 1500);
        });
      block.appendChild(button);
      return button;
    });
    return () => added.forEach((b) => b.remove());
  }, [path]);
  return null;
}
