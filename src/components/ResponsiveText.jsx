import React, { useRef, useState, useEffect } from "react";

const ResponsiveText = ({
  children,
  min = 10,
  max = 100,
  lineHeight = 1.25,
}) => {
  const containerRef = useRef(null);
  const spanRef = useRef(null);
  const [fontSize, setFontSize] = useState(max);

  useEffect(() => {
    const resizeText = () => {
      const container = containerRef.current;
      const span = spanRef.current;

      if (!container || !span) return;

      let newSize = max;

      // تا وقتی متن از ظرف بیرون بزنه، فونت رو کوچیک کن
      while (
        (span.scrollHeight > container.clientHeight ||
          span.scrollWidth > container.clientWidth) &&
        newSize > min
      ) {
        newSize -= 1;
        span.style.fontSize = `${newSize}px`;
      }

      setFontSize(newSize);
    };

    resizeText();

    // ریسپانسیو کردن با تغییر سایز صفحه
    window.addEventListener("resize", resizeText);
    return () => window.removeEventListener("resize", resizeText);
  }, [children, min, max]);

  return (
    <div
      ref={containerRef}
      style={{
        width: "100%",
        height: "1300px", // ارتفاع ثابت ظرف
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        overflow: "hidden",
        textAlign: "center",
      }}
    >
      <span
        ref={spanRef}
        style={{
          fontSize: `${fontSize}px`,
          lineHeight: lineHeight,
          whiteSpace: "normal",
          wordBreak: "break-word",
        }}
      >
        {children}
      </span>
    </div>
  );
};

export default ResponsiveText;
