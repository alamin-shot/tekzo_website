import type { OffFlowNoticeProps } from "@/types/props/dashboard";
import { copyFor } from "@/helpers/Dashboard/Overview/tracking/offFlowNotice.helpers";

export default function OffFlowNotice({ status }: OffFlowNoticeProps) {
  const { Icon, text } = copyFor(status.group, status.label);

  return (
    <div className="flex h-[214px] flex-col items-center justify-center gap-3 rounded-2xl bg-dash-bg-subtle px-6 text-center">
      <Icon className="size-9 text-dash-text-secondary" strokeWidth={1.4} aria-hidden />
      <p className="text-sm text-dash-text-secondary">{text}</p>
    </div>
  );
}
