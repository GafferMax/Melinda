"use client";

import { useEffect, useRef } from "react";

export function ElevenLabsWidget() {
  const container = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = container.current;
    if (!root) return;
    const widget = document.createElement("elevenlabs-convai");
    widget.setAttribute("agent-id", "agent_7201mb7zd4yge5a9dc6ycn3k86q8");
    widget.setAttribute("worklet-path-raw-audio-processor", "/vendor/elevenlabs/1.45.0/rawAudioProcessor.js");
    widget.setAttribute("worklet-path-audio-concat-processor", "/vendor/elevenlabs/1.45.0/audioConcatProcessor.js");
    root.appendChild(widget);
    if (!document.getElementById("elevenlabs-widget-script")) {
      const script = document.createElement("script");
      script.id = "elevenlabs-widget-script";
      // Worklets match the client bundled with this pinned widget release.
      script.src = "https://unpkg.com/@elevenlabs/convai-widget-embed@0.35.0";
      script.async = true;
      document.body.appendChild(script);
    }
    return () => widget.remove();
  }, []);

  return <div ref={container} />;
}
