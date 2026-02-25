import React from "react";
import { LazyView, lazyWithRetry } from "./components/LazyView";
const HeavyList2 = lazyWithRetry(
  () => import(/* webpackPrefetch: true */ "./components/HeavyList2"),
);

// Now wrapping all our imports in the custom lazyWithRetry method
const HeavyChart = lazyWithRetry(() => import("./components/HeavyChart"));
const HeavyWidget = lazyWithRetry(() => import("./components/HeavyWidget"));
const HeavyList = lazyWithRetry(() => import("./components/HeavyList"));
const HeavyFooter = lazyWithRetry(() => import("./components/HeavyFooter"));

const LoadingFallback = () => <div>Loading chunk...</div>;

export const App: React.FC = () => {
  return (
    <div>
      <h1>Lazy Loading App</h1>
      <p>Scroll down to load components incrementally.</p>

      <div className="spacer">Scroll Down...</div>

      <div className="lazy-wrapper">
        <LazyView
          fallback={<LoadingFallback />}
          rootMargin="100px"
          minHeight="200px"
        >
          <HeavyChart />
        </LazyView>
      </div>

      <div className="spacer">Scroll Down further...</div>

      <div className="lazy-wrapper">
        <LazyView
          fallback={<LoadingFallback />}
          rootMargin="100px"
          minHeight="200px"
        >
          <HeavyWidget />
        </LazyView>
      </div>

      <div className="spacer">Almost there...</div>

      <div className="lazy-wrapper">
        <LazyView
          fallback={<LoadingFallback />}
          rootMargin="100px"
          minHeight="300px"
        >
          <HeavyList />
        </LazyView>
      </div>

      <div className="spacer">Keep scrolling...</div>

      <div className="lazy-wrapper">
        <LazyView
          fallback={<LoadingFallback />}
          rootMargin="100px"
          minHeight="300px"
        >
          <HeavyList2 />
        </LazyView>
      </div>

      <div className="spacer">Keep scrolling...</div>

      <div className="lazy-wrapper">
        <LazyView
          fallback={<LoadingFallback />}
          rootMargin="100px"
          minHeight="150px"
        >
          <HeavyFooter />
        </LazyView>
      </div>
    </div>
  );
};
