import { useCallback, useEffect, useRef, useState } from "react";
import type { MouseEvent } from "react";
import type { SpeechRecognitionLike, VoiceSearchState } from "@/types/search";

const ERROR_MESSAGES: Record<string, string> = {
  "not-allowed": "Mic blocked — click the icon in the address bar to allow microphone.",
  "service-not-allowed": "Voice recognition is blocked by browser settings.",
  "audio-capture": "No microphone found. Please connect a microphone.",
  network: "Voice service unavailable. Check your connection or try Chrome.",
  "no-speech": "Didn't catch that. Please try speaking again.",
  "language-not-supported": "Voice search language is not supported.",
};

async function ensureMicPermission(): Promise<"granted" | "denied" | "not-found"> {
  if (navigator.permissions?.query) {
    try {
      const status = await navigator.permissions.query({
        name: "microphone" as PermissionName,
      });
      if (status.state === "denied") return "denied";
      if (status.state === "granted") return "granted";
    } catch {
      // Safari and some browsers do not support querying "microphone".
    }
  }

  if (navigator.mediaDevices?.getUserMedia) {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      stream.getTracks().forEach((track) => track.stop());
      return "granted";
    } catch (err) {
      const name = err instanceof DOMException ? err.name : "";
      if (name === "NotFoundError" || name === "DevicesNotFoundError") {
        return "not-found";
      }
      if (name === "NotAllowedError" || name === "PermissionDeniedError") {
        return "denied";
      }
    }
  }

  // Fallback to SpeechRecognition's own permission prompt if mediaDevices is unavailable.
  return "granted";
}

// Browser speech-to-text for the search bar (Chrome/Edge/Safari).
// Calls onTranscript with the recognized text and surfaces actionable errors.
export function useVoiceSearch(onTranscript: (transcript: string) => void): VoiceSearchState {
  const [isListening, setIsListening] = useState(false);
  const [liveTranscript, setLiveTranscript] = useState("");
  const [voiceError, setVoiceError] = useState<string | null>(null);
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const startingRef = useRef(false);
  const errorTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearVoiceError = useCallback(() => {
    if (errorTimerRef.current) {
      clearTimeout(errorTimerRef.current);
      errorTimerRef.current = null;
    }
    setVoiceError(null);
  }, []);

  const showVoiceError = useCallback((message: string) => {
    if (errorTimerRef.current) clearTimeout(errorTimerRef.current);
    setVoiceError(message);
    errorTimerRef.current = setTimeout(() => {
      setVoiceError(null);
      errorTimerRef.current = null;
    }, 4500);
  }, []);

  useEffect(() => {
    return () => {
      if (errorTimerRef.current) clearTimeout(errorTimerRef.current);
      try {
        recognitionRef.current?.abort?.() ?? recognitionRef.current?.stop();
      } catch {
        // Ignore cleanup errors if recognition was never started or already ended.
      }
      recognitionRef.current = null;
    };
  }, []);

  const stopListening = useCallback(() => {
    try {
      recognitionRef.current?.stop();
    } catch {
      // Ignore stop errors.
    }
    recognitionRef.current = null;
    startingRef.current = false;
    setLiveTranscript("");
    setIsListening(false);
  }, []);

  const toggleListening = async (e: MouseEvent<HTMLElement>) => {
    e.stopPropagation();
    e.preventDefault();
    clearVoiceError();

    if (isListening || recognitionRef.current) {
      stopListening();
      return;
    }

    if (startingRef.current || typeof window === "undefined") return;

    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      showVoiceError(
        window.isSecureContext === false
          ? "Voice search requires a secure (HTTPS) connection."
          : "Voice search isn't supported in this browser. Try Chrome or Edge.",
      );
      return;
    }

    startingRef.current = true;
    const permission = await ensureMicPermission();
    if (permission === "denied") {
      startingRef.current = false;
      showVoiceError(ERROR_MESSAGES["not-allowed"]);
      return;
    }
    if (permission === "not-found") {
      startingRef.current = false;
      showVoiceError(ERROR_MESSAGES["audio-capture"]);
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = true;
    recognition.lang = "en-US";

    recognition.onstart = () => {
      startingRef.current = false;
      setLiveTranscript("");
      setIsListening(true);
    };
    recognition.onresult = ({ results }) => {
      let combined = "";
      let hasFinal = false;

      for (let i = 0; i < results.length; i += 1) {
        const result = results[i];
        const piece = result?.[0]?.transcript ?? "";
        combined += piece;
        if (result?.isFinal) hasFinal = true;
      }

      const trimmed = combined.trim();
      setLiveTranscript(trimmed);

      if (hasFinal) {
        if (trimmed) {
          onTranscript(trimmed);
        }
        recognitionRef.current = null;
        startingRef.current = false;
        setLiveTranscript("");
        setIsListening(false);
      }
    };
    recognition.onend = () => {
      recognitionRef.current = null;
      startingRef.current = false;
      setLiveTranscript("");
      setIsListening(false);
    };
    recognition.onerror = (event) => {
      recognitionRef.current = null;
      startingRef.current = false;
      setLiveTranscript("");
      setIsListening(false);
      if (event?.error && event.error !== "aborted") {
        showVoiceError(
          ERROR_MESSAGES[event.error] ?? "Voice search failed. Please try again.",
        );
      }
    };

    try {
      recognitionRef.current = recognition;
      recognition.start();
    } catch {
      recognitionRef.current = null;
      startingRef.current = false;
      setLiveTranscript("");
      setIsListening(false);
      showVoiceError("Could not start voice search. Please try again.");
    }
  };

  return { isListening, liveTranscript, voiceError, clearVoiceError, stopListening, toggleListening };
}
