"use client";
import { useState } from "react";
export function BeforeAfter({
  before,
  after,
  beforeAlt,
  afterAlt,
}: {
  before: string;
  after: string;
  beforeAlt: string;
  afterAlt: string;
}) {
  const [position, setPosition] = useState(50);
  return (
    <figure className="comparison">
      <div className="comparison-frame">
        <img src={before} alt={beforeAlt} />
        <img
          src={after}
          alt={afterAlt}
          style={{ clipPath: "inset(0 0 0 " + position + "%)" }}
        />
      </div>
      <label>
        مرز مقایسه تصاویر
        <input
          type="range"
          min="0"
          max="100"
          value={position}
          onChange={(e) => setPosition(Number(e.target.value))}
        />
      </label>
    </figure>
  );
}
