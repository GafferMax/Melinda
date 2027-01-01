"use client";

import { useEffect, useRef } from "react";

export function ElevenLabsWidget() {
  const container = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = container.current;
    if (!root) return;
    const widget = document.createElement("elevenlabs-convai");
    widget.setAttribute("agent-id", "agent_7201mb7zd4yge5a9dc6ycn3k86q8");
    root.appendChild(widget);
    if (!document.getElementById("elevenlabs-widget-script")) {
      const script = document.createElement("script");
      script.id = "elevenlabs-widget-script";
      script.src = "https://unpkg.com/@elevenlabs/convai-widget-embed";
      script.async = true;
      document.body.appendChild(script);
    }
    return () => widget.remove();
  }, []);

  return <div ref={container} />;
}
