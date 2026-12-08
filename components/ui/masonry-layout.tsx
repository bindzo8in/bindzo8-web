"use client";

import React, {
  useCallback,
  useEffect,
  useRef,
} from "react";

const MASONRY_MIN_WIDTH = "(min-width: 640px)";

interface MasonryInstance {
  destroy?: () => void;
  layout?: () => void;
  reloadItems?: () => void;
}

interface MasonryLayoutProps<T> {
  items: T[];

  renderItem: (
    item: T,
    index: number,
  ) => React.ReactNode;

  getKey: (
    item: T,
    index: number,
  ) => React.Key;

  className?: string;
  itemClassName?: string;
  sizerClassName?: string;
  gutterClassName?: string;
}

export default function MasonryLayout<T>({
  items,
  renderItem,
  getKey,
  className = "",
  itemClassName = "",
  sizerClassName = "",
  gutterClassName = "",
}: MasonryLayoutProps<T>) {
  const gridRef = useRef<HTMLDivElement>(null);

  const masonryRef = useRef<MasonryInstance | null>(null);

  const initializedRef = useRef(false);
  const initializingRef = useRef(false);

  const initializeMasonry = useCallback(async () => {
    if (
      typeof window === "undefined" ||
      !window.matchMedia(MASONRY_MIN_WIDTH).matches
    ) {
      return;
    }

    const grid = gridRef.current;

    if (!grid) return;

    // Prevent duplicate initialization
    if (initializedRef.current) {
      masonryRef.current?.reloadItems?.();
      masonryRef.current?.layout?.();
      return;
    }

    if (initializingRef.current) return;
    initializingRef.current = true;

    try {
      const [
        MasonryModule,
        imagesLoadedModule,
      ] = await Promise.all([
        import("masonry-layout"),
        import("imagesloaded"),
      ]);

      const Masonry =
        MasonryModule.default;

      const imagesLoaded =
        imagesLoadedModule.default;

      if (
        !gridRef.current ||
        !window.matchMedia(MASONRY_MIN_WIDTH).matches
      ) {
        return;
      }

      const masonry = new Masonry(grid, {
        itemSelector: ".masonry-item",
        columnWidth: ".masonry-sizer",
        gutter: ".masonry-gutter-sizer",
        percentPosition: true,
        transitionDuration: "0.4s",
        horizontalOrder: true,
      });

      masonryRef.current = masonry;

      initializedRef.current = true;

      imagesLoaded(grid, () => {
        masonry.reloadItems?.();
        masonry.layout?.();
      });
    } finally {
      initializingRef.current = false;
    }
  }, []);

  /*
   * Initialize Masonry
   */
  useEffect(() => {
    const layoutMedia = window.matchMedia(MASONRY_MIN_WIDTH);
    const destroyMasonry = () => {
      masonryRef.current?.destroy?.();
      masonryRef.current = null;
      initializedRef.current = false;
    };
    const handleLayoutChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        void initializeMasonry();
      } else {
        destroyMasonry();
      }
    };

    void initializeMasonry();
    layoutMedia.addEventListener("change", handleLayoutChange);

    return () => {
      layoutMedia.removeEventListener("change", handleLayoutChange);
      destroyMasonry();
    };
  }, [initializeMasonry]);

  /*
   * Recalculate when items change
   */
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!window.matchMedia(MASONRY_MIN_WIDTH).matches) return;

    const timeout = window.setTimeout(async () => {
      const masonry = masonryRef.current;
      const grid = gridRef.current;

      if (!masonry || !grid) return;

      masonry.reloadItems?.();
      masonry.layout?.();

      const imagesLoadedModule =
        await import("imagesloaded");

      const imagesLoaded =
        imagesLoadedModule.default;

      imagesLoaded(grid, () => {
        masonry.reloadItems?.();
        masonry.layout?.();
      });
    }, 100);

    return () => {
      window.clearTimeout(timeout);
    };
  }, [items]);

  /*
   * Responsive resize handling
   */
  useEffect(() => {
    if (typeof window === "undefined") return;

    const grid = gridRef.current;

    if (!grid) return;

    const resizeObserver = new ResizeObserver(() => {
      masonryRef.current?.layout?.();
    });

    resizeObserver.observe(grid);

    return () => {
      resizeObserver.disconnect();
    };
  }, []);

  return (
    <div
      ref={gridRef}
      className={`masonry-grid relative w-full ${className}`}
    >
      {/* Column width */}
      <div
        aria-hidden="true"
        className={`masonry-sizer ${sizerClassName}`}
      />

      {/* Gutter */}
      <div
        aria-hidden="true"
        className={`masonry-gutter-sizer ${gutterClassName}`}
      />

      {items.map((item, index) => (
        <div
          key={getKey(item, index)}
          className={`masonry-item ${itemClassName}`}
        >
          {renderItem(item, index)}
        </div>
      ))}
    </div>
  );
}