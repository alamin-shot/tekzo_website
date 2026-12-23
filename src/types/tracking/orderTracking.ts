/** Sent with an order, so the backend can report the sale to the ad platforms. Without consent, nothing else is sent. */
export type OrderTracking = {
  /** true only after the visitor accepted cookies; the backend reports nothing on false. */
  consent: boolean;
  fbp?: string;
  fbc?: string;
  ttp?: string;
  ttclid?: string;
  gclid?: string;
  ga_client_id?: string;
  ga_session_id?: string;
  source_url?: string;
  user_agent?: string;
};
