"use client";

import { useEffect, useRef } from "react";

const LUNA_TEXT_CONTENTS = JSON.stringify({
  main_label: "Tanya Luna",
  start_call: "Bicara dengan Luna",
  chatting_status: "Terhubung dengan Luna",
  listening_status: "Mendengarkan Anda...",
  speaking_status: "Luna berbicara...",
  thinking_status: "Luna menyiapkan jawaban...",
  typing_indicator: "Luna sedang mengetik...",
  input_placeholder: "Tanyakan jadwal dokter atau layanan...",
  agent_ended_conversation: "Luna mengakhiri percakapan",
});

export function ElevenLabsWidget() {
  const container = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = container.current;
    if (!root) return;
    const widget = document.createElement("elevenlabs-convai");
    widget.setAttribute("agent-id", "agent_7201mb7zd4yge5a9dc6ycn3k86q8");
    widget.setAttribute("use-rtc", "true");
    widget.setAttribute("language", "id");
    widget.setAttribute("avatar-orb-color-1", "#078d8f");
    widget.setAttribute("avatar-orb-color-2", "#f97316");
    widget.setAttribute("transcript-speech-sync", "true");
    widget.setAttribute("strip-audio-tags", "true");
    widget.setAttribute("show-agent-status", "true");
    widget.setAttribute("text-contents", LUNA_TEXT_CONTENTS);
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
