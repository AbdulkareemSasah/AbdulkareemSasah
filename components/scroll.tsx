"use client";
import React, { useEffect, useRef } from "react";

const ScrollComponent = () => {
  const intersectionRef = useRef(null);

  useEffect(() => {
    const options = {
      root: null, // viewport
      rootMargin: "0px",
      threshold: 0.5, // يمكنك تعديل هذه القيمة حسب احتياجاتك
    };

    const callback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          // عنصر داخل منطقة العرض
          console.log("Element is visible:", entry.target.id);
          // يمكنك فعل شيء آخر مع العنصر هنا
        }
      });
    };

    const observer = new IntersectionObserver(callback, options);

    if (intersectionRef.current) {
      observer.observe(intersectionRef.current);
    }

    // عند انتهاء المكون أو لإلغاء المراقبة
    return () => {
      if (intersectionRef.current) {
        observer.unobserve(intersectionRef.current);
      }
      observer.disconnect();
    };
  }, []);

  return (
    <div style={{ height: "1000px", overflowY: "scroll" }}>
      <div style={{ height: "2000px" }}>
        <div id="target-element" ref={intersectionRef}>
          This is the target element to observe
        </div>
      </div>
    </div>
  );
};

export default ScrollComponent;
