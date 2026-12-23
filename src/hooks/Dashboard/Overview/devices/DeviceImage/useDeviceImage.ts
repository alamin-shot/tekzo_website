import { useState } from "react";

export function useDeviceImage() {
  const [failed, setFailed] = useState(false);

  return { failed, setFailed };
}
