import { useEffect, useState } from "react";
import { FiArrowUp } from "react-icons/fi";
import "../styles/scrollToTop.css";

export default function ScrollToTop() {
  const [scroll, setScroll] = useState({ visible: false, percent: 0 });

  useEffect(() => {
    const update = () => {
      const root = document.scrollingElement;
      const maxScroll = root.scrollHeight - root.clientHeight;
      const percent =
        maxScroll > 0
          ? Math.min(100, Math.max(0, Math.round((root.scrollTop / maxScroll) * 100)))
          : 0;
      const visible = root.scrollTop > 400;

      setScroll((previous) =>
        previous.visible === visible && previous.percent === percent
          ? previous
          : { visible, percent }
      );
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);

    // Recalculate when filters or expandable sections change the page height.
    const observer = new ResizeObserver(update);
    observer.observe(document.body);

    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      observer.disconnect();
    };
  }, []);

  return (
    <a
      href="#home"
      className={`scroll-top${scroll.visible ? " show" : ""}`}
      aria-label="Back to top"
      title={`${scroll.percent}% scrolled · ${100 - scroll.percent}% left`}
      style={{ "--scroll-progress": `${scroll.percent}%` }}
    >
      <FiArrowUp size={19} aria-hidden="true" />
      <span aria-hidden="true">{scroll.percent}%</span>
    </a>
  );
}