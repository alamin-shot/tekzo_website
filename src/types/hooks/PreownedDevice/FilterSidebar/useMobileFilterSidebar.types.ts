export interface UseMobileFilterSidebarParams {
  storages: unknown;
  storageSearchTerm: string;
  isOpen: boolean;
  onClose: (() => void) & (() => void);
}
