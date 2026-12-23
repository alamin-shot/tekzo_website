import { useEnsureScrolling } from "@/hooks/useBodyScrollLock";
import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { useTransition, useState, useMemo } from "react";
import { filterList, fieldsOf } from "@/lib/json";
import { includesAny } from "@/Components/PreownedDevice/PreOwnedDeviceClient/preOwnedDeviceClient.helpers";

interface UsePreOwnedDeviceRomOnlyStoragesParams {
  storages: unknown;
}

export function usePreOwnedDeviceRomOnlyStorages({ storages }: UsePreOwnedDeviceRomOnlyStoragesParams) {
  useEnsureScrolling();

  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();
  const [showSpecsModal, setShowSpecsModal] = useState(false);
  const [showPerksModal, setShowPerksModal] = useState(false);
  const [showFAQModal, setShowFAQModal] = useState(false);
  const [showDeliveryModal, setShowDeliveryModal] = useState(false);
  const [showConditionModal, setShowConditionModal] = useState(false);
  void isPending;

  // Derive filter values directly from URL
  const selectedCondition = searchParams.get("condition") || null;
  const selectedStorage = searchParams.get("storage") || null;
  const minPrice = searchParams.get("min_price") || null;
  const maxPrice = searchParams.get("max_price") || null;
  const sortBy = searchParams.get("sort_by") || null;
  const batteryHealth = searchParams.get("battery_health") || null;

  const romOnlyStorages = useMemo(() => {
    return filterList(storages, (s) => !includesAny(fieldsOf(s).name, "/"));
  }, [storages]);
  void romOnlyStorages;

  return {
    selectedCondition, selectedStorage, minPrice, maxPrice, batteryHealth, sortBy,
    pathname, startTransition, router, setShowConditionModal, setShowSpecsModal,
    setShowPerksModal, setShowFAQModal, setShowDeliveryModal, showSpecsModal,
    showPerksModal, showFAQModal, showDeliveryModal, showConditionModal,
  };
}
