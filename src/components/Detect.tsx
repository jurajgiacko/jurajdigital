import { CSSProperties } from "react";

interface DetectProps {
  label: string;
  dashed?: boolean;
  tagRight?: boolean; // popisok zarovnany k pravemu okraju ramceka
  delay?: string;
  style: CSSProperties; // poloha v % voci fotke
}

export default function Detect({ label, dashed, tagRight, delay, style }: DetectProps) {
  return (
    <div
      aria-hidden="true"
      className={`detect ${dashed ? "detect-dash" : ""}`}
      style={{ ...style, animationDelay: delay }}
    >
      <span className={`detect-tag ${tagRight ? "detect-tag-right" : ""}`}>
        {label}
      </span>
    </div>
  );
}
