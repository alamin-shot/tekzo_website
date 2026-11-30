import type { DevicesCardProps } from "@/types/props/dashboard";
import NotchedCard from "../ui/NotchedCard";
import DeviceTile from "./DeviceTile";

/** Shop-bought, serial-numbered devices (up to 6 listed; "View all" hidden until a devices page exists). */
export default function DevicesCard({ devices }: DevicesCardProps) {
  return (
    <NotchedCard className="p-4">
      <h2 className="px-1 pt-1 text-[13px] text-dash-text-secondary">
        My Devices <span className="text-dash-text-secondary">({devices.count})</span>
      </h2>

      {devices.items.length === 0 ? (
        <p className="mt-6 px-1 text-sm text-dash-text-secondary">Devices you buy in our shops show up here with their warranty.</p>
      ) : (
        <ul className="mt-4 grid grid-cols-2 gap-2.5">
          {devices.items.map((d) => (
            <DeviceTile key={d.serial} device={d} />
          ))}
        </ul>
      )}
    </NotchedCard>
  );
}
