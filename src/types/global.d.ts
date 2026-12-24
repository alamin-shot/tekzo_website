// Globals the app reads or writes on `window`.
import type { DataLayerEntry } from "./tracking";
import type { SpeechRecognitionCtor } from "./search";
import type { AppleIdSdk, FacebookSdk, GoogleIdentity } from "./social";

declare global {
  interface Window {
    /** GTM data layer. Created lazily (`window.dataLayer = window.dataLayer || []`). */
    dataLayer?: DataLayerEntry[];
    /** Set by Google Tag Manager once it has loaded. */
    google_tag_manager?: unknown;
    /** PurchaseTracker de-dupe flag (AUDIT_NOTES N9). */
    __purchase_fired?: boolean;
    /** Web Speech API (useVoiceSearch); either may be missing. */
    SpeechRecognition?: SpeechRecognitionCtor;
    webkitSpeechRecognition?: SpeechRecognitionCtor;
    /** Social sign-in SDKs, loaded on demand by lib/socialAuth.ts (UPD-003). */
    google?: GoogleIdentity;
    FB?: FacebookSdk;
    AppleID?: AppleIdSdk;
  }
}

export {};
