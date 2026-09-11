import { useEffect, useRef, useState } from "react";

export default function ScrollProgress() {
  const barRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let ticking = false;
    const update = () => {
      const scrollTop = window.scrollY;
      const height = document.documentElement.scrollHeight - window.innerHeight;
      const progress = height > 0 ? scrollTop / height : 0;
      if (barRef.current) barRef.current.style.transform = `scaleX(${progress})`;
      setVisible(scrollTop > 120);
      ticking = false;
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return <div ref={barRef} className={`scroll-progress ${visible ? "is-visible" : ""}`} aria-hidden="true" />;
}
