import { useVirtualizer } from "@tanstack/react-virtual";
import { useRef, useState, useEffect, useCallback } from "react";

export default function VirtualList({
  initialCount = 100,
  loadBatch = 50,
  height = 300,
  width = 300,
  rowHeight = 30,
  renderItem,
}) {
  const parentRef = useRef(null);
  const [count, setCount] = useState(initialCount);

  const estimateSize = useCallback(() => rowHeight, [rowHeight]);

  const rowVirtualizer = useVirtualizer({
    count,
    getScrollElement: () => parentRef.current,
    estimateSize,
    overscan: 5,
  });

  const virtualItems = rowVirtualizer.getVirtualItems();

  // Load more when the last virtual item reaches the end
  useEffect(() => {
    if (!virtualItems.length) return;
    const last = virtualItems[virtualItems.length - 1];
    if (last && last.index >= count - 1) {
      setCount((c) => c + loadBatch);
    }
  }, [virtualItems, count, loadBatch]);

  const totalSize = rowVirtualizer.getTotalSize();

  return (
    <div
      ref={parentRef}
      style={{ height, width, overflow: "auto", border: "1px solid #ccc" }}
    >
      <div style={{ height: totalSize, position: "relative" }}>
        {virtualItems.map((virtualRow) => {
          const top = virtualRow.start;
          return (
            <div
              key={virtualRow.key}
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                height: virtualRow.size,
                transform: `translateY(${top}px)`,
                borderBottom: "1px solid #eee",
                lineHeight: `${rowHeight}px`,
                paddingLeft: 8,
                boxSizing: "border-box",
                background: "white",
              }}
            >
              {renderItem ? renderItem(virtualRow.index) : `Item ${virtualRow.index + 1}`}
            </div>
          );
        })}
      </div>
    </div>
  );
}

