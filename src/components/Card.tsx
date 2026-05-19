import React from "react";

type Props = {
  children: React.ReactNode;
  large?: boolean;
  className?: string;
};

export default function Card({ children, large = false, className = "" }: Props) {
  return (
    <div className={[large ? "ui-card-lg" : "ui-card", className].join(" ")}>{children}</div>
  );
}
