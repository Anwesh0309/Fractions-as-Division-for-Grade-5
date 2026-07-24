import React from 'react';

export default function FractionDisplay({
  numerator,
  denominator,
  whole = 0,
  size = "md", // sm, md, lg, xl
  colorClass = "text-white"
}) {
  const sizeMap = {
    sm: { text: "text-lg", whole: "text-xl", pad: "px-1", bar: "h-[2px]" },
    md: { text: "text-2xl", whole: "text-3xl", pad: "px-2", bar: "h-[3px]" },
    lg: { text: "text-4xl", whole: "text-5xl", pad: "px-3", bar: "h-[4px]" },
    xl: { text: "text-5xl font-black", whole: "text-6xl font-black", pad: "px-4", bar: "h-[5px]" }
  };

  const currentSize = sizeMap[size] || sizeMap.md;

  if (denominator === 1 || !denominator) {
    return (
      <span className={`inline-flex items-center font-black ${currentSize.whole} ${colorClass}`}>
        {whole || numerator}
      </span>
    );
  }

  return (
    <div className={`inline-flex items-center gap-1.5 font-bold ${colorClass}`}>
      {whole > 0 && (
        <span className={`${currentSize.whole} font-black drop-shadow-md`}>
          {whole}
        </span>
      )}
      <div className={`inline-flex flex-col items-center justify-center leading-none ${currentSize.pad}`}>
        <span className={`${currentSize.text} font-black border-b-0 py-0.5`}>
          {numerator}
        </span>
        <div className={`w-full ${currentSize.bar} bg-current rounded-full my-0.5`} />
        <span className={`${currentSize.text} font-black py-0.5`}>
          {denominator}
        </span>
      </div>
    </div>
  );
}
