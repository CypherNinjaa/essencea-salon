"use client";

import { useEffect } from "react";

export function DeveloperConsoleCredit() {
  useEffect(() => {
    if (typeof window === "undefined") return;

    const titleStyle = [
      "color: #D5A755",
      "font-size: 15px",
      "font-weight: bold",
      "padding: 8px 14px",
      "border-radius: 6px",
      "background: #0f231c",
      "border: 1px solid #D5A755",
      "text-shadow: 0 0 6px rgba(213, 167, 85, 0.4)",
    ].join(";");

    const bodyStyle = [
      "color: #2b2b2b",
      "font-size: 12px",
      "font-family: monospace",
      "line-height: 1.7",
    ].join(";");

    console.log(
      "%c✨ Crafted & Developed with Precision by Vikash Kumar (@vikashintech) ✨",
      titleStyle
    );
    console.log(
      "%c🚀 Full Stack Engineer & UI/UX Specialist\n" +
        "🌐 Portfolio & Profile: https://essencea.in/developer\n" +
        "🐙 GitHub: https://github.com/cypherninjaa\n" +
        "💼 LinkedIn: https://www.linkedin.com/in/vikashintech/\n" +
        "📸 Instagram: https://www.instagram.com/vikashintech\n" +
        "📝 Hashnode: https://hashnode.com/@vikashintech\n\n" +
        "Interested in building world-class digital experiences? Let's connect!",
      bodyStyle
    );
  }, []);

  return null;
}
