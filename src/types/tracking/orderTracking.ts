/** Sent with an order, so the backend can report the sale to the ad platforms. After a no, nothing else is sent. */
export type OrderTracking = {
  /** true: accepted. false: declined, and the backend reports nothing. Left out: no answer yet, which the backend reports. */
  consent?: boolean;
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
