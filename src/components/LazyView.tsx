import React, { useState, useEffect, useRef, Suspense, ReactNode } from "react";

export const lazyWithRetry = (componentImport: () => Promise<any>) => {
  return React.lazy(async () => {
    try {
      return await componentImport();
    } catch (error) {
      console.error("Lazy import failed:", error);
      throw error;
    }
  });
};

import { ErrorBoundary } from "react-error-boundary";
interface LazyViewProps {
  children: ReactNode;
  fallback?: ReactNode;
  errorFallback?: ReactNode;
  rootMargin?: string;
  minHeight?: string | number;
}

export const LazyView: React.FC<LazyViewProps> = ({
  children,
  fallback = <div>Loading...</div>,
  errorFallback,
  rootMargin = "200px",
  minHeight = "100px",
}) => {
  const [isInView, setIsInView] = useState(false);
  const [retryKey, setRetryKey] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          observer.disconnect();
        }
      },
      { rootMargin, threshold: 0.01 },
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, [rootMargin]);

  const handleRetry = () => {
    setRetryKey((prev) => prev + 1);
  };

  return (
    <div ref={containerRef} style={{ minHeight }}>
      {isInView && (
        <ErrorBoundary
          onReset={() => {
            window.location.reload();
          }}
          key={retryKey}
          fallbackRender={({ resetErrorBoundary }) =>
            errorFallback ? (
              <>{errorFallback}</>
            ) : (
              <div
                style={{
                  padding: "20px",
                  border: "1px solid #ff4d4f",
                  borderRadius: "4px",
                  textAlign: "center",
                }}
              >
                Failed to load chunk.
                <button
                  onClick={() => {
                    window.location.reload();
                  }}
                  style={{ marginLeft: "10px" }}
                >
                  Reload Page
                </button>
              </div>
            )
          }
        >
          <Suspense fallback={fallback}>{children}</Suspense>
        </ErrorBoundary>
      )}
    </div>
  );
};
