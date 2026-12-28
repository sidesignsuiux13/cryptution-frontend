import { useEffect, useRef, useState } from "react";
import { useTheme } from "../../hooks/use-theme";
import { useIsMobile } from "@/hooks/use-media-query";

export function TradingViewWidget() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { theme } = useTheme();
  const isMobile = useIsMobile();
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || shouldLoad) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: "200px 0px" },
    );

    observer.observe(container);
    return () => observer.disconnect();
  }, [shouldLoad]);

  useEffect(() => {
    if (!shouldLoad) return;

    const container = containerRef.current;
    if (!container) return;

    const widgetDiv = container.querySelector(".tradingview-widget-container__widget");
    if (!widgetDiv) return;

    widgetDiv.innerHTML = "";

    const isDark = theme === "dark";

    const script = document.createElement("script");
    script.type = "text/javascript";
    script.src =
      "https://s3.tradingview.com/external-embedding/embed-widget-advanced-chart.js";
    script.async = true;
    script.innerHTML = JSON.stringify({
      allow_symbol_change: true,
      calendar: false,
      details: false,
      hide_side_toolbar: true,
      hide_top_toolbar: false,
      hide_legend: false,
      hide_volume: false,
      hotlist: false,
      interval: "D",
      locale: "en",
      save_image: true,
      style: "1",
      symbol: "NASDAQ:AAPL",
      theme: isDark ? "dark" : "light",
      timezone: "Etc/UTC",
      backgroundColor: isDark ? "#08213F" : "#ffffff",
      gridColor: isDark
        ? "rgba(255, 255, 255, 0.06)"
        : "rgba(46, 46, 46, 0.06)",
      watchlist: [],
      withdateranges: false,
      compareSymbols: [],
      studies: [],
      autosize: true,
    });

    widgetDiv.appendChild(script);

    return () => {
      widgetDiv.innerHTML = "";
    };
  }, [theme, shouldLoad]);

  return (
    <div
      ref={containerRef}
      className="tradingview-widget-container group relative overflow-hidden rounded-2xl border border-border"
      style={{ height: isMobile ? "320px" : "520px", width: "100%" }}
    >
      <div
        className="tradingview-widget-container__widget"
        style={{ height: "calc(100% - 32px)", width: "100%" }}
      />
      {!shouldLoad ? (
        <div className="absolute inset-0 flex items-center justify-center bg-card/40 text-sm text-muted-foreground">
          Loading chart…
        </div>
      ) : null}
      <div className="tradingview-widget-copyright text-center text-xs text-muted-foreground py-1">
        <a
          href="https://www.tradingview.com/symbols/NASDAQ-AAPL/"
          rel="noopener nofollow"
          target="_blank"
          className="text-accent hover:underline"
        >
          AAPL stock chart
        </a>
        <span> by TradingView</span>
      </div>
    </div>
  );
}
