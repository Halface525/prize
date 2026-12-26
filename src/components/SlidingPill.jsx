import { useLayoutEffect, useRef } from "react";

// Measure the real label widths so the indicator also follows font and language changes.
export function SlidingPill({ className = "switcher", children, ...props }) {
  const group = useRef(null);
  useLayoutEffect(() => {
    const root = group.current;
    const marker = root.firstElementChild;
    const selected = root.querySelector(':scope > [aria-current], :scope > [aria-pressed="true"]');

    function align() {
      if (!selected?.offsetWidth) {
        marker.hidden = true;
        return;
      }
      marker.style.width = selected.offsetWidth + "px";
      marker.style.height = selected.offsetHeight + "px";
      marker.style.transform = "translate(" + selected.offsetLeft + "px," + selected.offsetTop + "px)";
      marker.hidden = false;
    }

    align();
    const observer = new ResizeObserver(align);
    observer.observe(root);
    for (const item of root.children) {
      if (item !== marker) observer.observe(item);
    }
    return () => observer.disconnect();
  });

  return (
    <div ref={group} className={"sliding-pill " + className} {...props}>
      <i className="pill-marker" aria-hidden="true" />
      {children}
    </div>
  );
}
