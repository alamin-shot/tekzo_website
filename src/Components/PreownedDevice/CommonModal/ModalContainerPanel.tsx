import ModalContainer from "@/Components/PreownedDevice/CommonModal/ModalContainer";
import type { ReactNode } from "react";

interface ModalContainerPanelProps {
  maxWidth: string;
  gradientFrom: string;
  gradientTo: string;
  icon: string | undefined;
  title: ReactNode;
  onClose: () => void;
  children: ReactNode;
}

export default function ModalContainerPanel({
  maxWidth,
  gradientFrom,
  gradientTo,
  icon,
  title,
  onClose,
  children,
}: ModalContainerPanelProps) {
  return (
    <ModalContainer
      maxWidth={maxWidth}
      gradientFrom={gradientFrom}
      gradientTo={gradientTo}
      icon={icon}
      title={title}
      onClose={onClose}
    >
      {children}
    </ModalContainer>
  );
}
