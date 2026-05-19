"use client";
import React from "react";

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "ghost";
};

export default function Button({ variant = "primary", className = "", children, ...rest }: Props) {
  const base = "btn";
  const v = variant === "primary" ? "btn-primary" : "btn-ghost";
  return (
    <button className={[base, v, className].join(" ")} {...rest}>
      {children}
    </button>
  );
}
