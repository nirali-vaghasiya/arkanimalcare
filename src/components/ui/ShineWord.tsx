"use client";

// src/components/ui/ShineWord.tsx
// Footer watermark word: a white shine that follows the mouse inside the text only.
// Move left -> right and the line moves left -> right; move right -> left and it goes back the same way.
import { useState } from "react";

const OFF_LEFT = -40;
const OFF_RIGHT = 140;

export default function ShineWord({ children }: { children: string }) {
  const [x, setX] = useState(OFF_LEFT);

  return (
    <span
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        setX(((e.clientX - r.left) / r.width) * 100);
      }}
      onMouseLeave={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        setX(e.clientX < r.left + r.width / 2 ? OFF_LEFT : OFF_RIGHT);
      }}
      className="shine-word cursor-default bg-clip-text text-transparent [-webkit-background-clip:text]"
      style={{ ["--x" as string]: `${x}%` }}
    >
      {children}
    </span>
  );
}
