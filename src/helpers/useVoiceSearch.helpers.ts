export async function ensureMicPermission(): Promise<"granted" | "denied" | "not-found"> {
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
