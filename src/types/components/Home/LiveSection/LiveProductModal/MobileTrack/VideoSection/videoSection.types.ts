export interface VideoSectionProps {
  index: number;
  product: unknown;
  muted: boolean;
  onMuteToggle: () => void;
  onClose: () => void;
  onNavigate: (dir: number) => void;
  products: unknown;
}
