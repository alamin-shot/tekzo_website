"use client";

import { useDangerZoneTab } from "@/Components/Affiliate/Tabs/DangerZoneTab/hooks/useDangerZoneTab";
import DirectURLEntrySection from "@/Components/Affiliate/Tabs/DangerZoneTab/DirectURLEntrySection";
import ConfirmDeleteDialog from "@/Components/Affiliate/Tabs/DangerZoneTab/ConfirmDeleteDialog";
import DangerZoneHeader from "@/Components/Affiliate/Tabs/DangerZoneTab/DangerZoneHeader";
import CouponsDangerTab from "@/Components/Affiliate/Tabs/DangerZoneTab/CouponsDangerTab";
import ProductsDangerTab from "@/Components/Affiliate/Tabs/DangerZoneTab/ProductsDangerTab";
import CreateRequestCustomFields from "@/Components/Affiliate/Tabs/DangerZoneTab/CreateRequestCustomFields";
import AddTrackingProductModal from "@/Components/Affiliate/Tabs/DangerZoneTab/AddTrackingProductModal";
import EditPromoCouponFields from "@/Components/Affiliate/Tabs/DangerZoneTab/EditPromoCouponFields";

export default function DangerZoneTab() {
  const dangerZoneTab = useDangerZoneTab();
  const {
    isDangerZoneUnlocked, isDangerPage, isLight, navigateTo, unlockDangerZone, activeTab,
    confirmModal, setConfirmModal, handleConfirmDelete, editCouponModal,
    setEditCouponModal, handleSaveEditCoupon, showRequestCouponModal, isAddModalOpen,
  } = dangerZoneTab;

  return (
    <div className="space-y-6 animate-in fade-in-50 duration-200">
      {/* ─── Direct URL Entry / Gatekeeper Confirmation Modal ─── */}
      {!isDangerZoneUnlocked && isDangerPage && (
        <DirectURLEntrySection
          isLight={isLight}
          navigateTo={navigateTo}
          unlockDangerZone={unlockDangerZone}
        />
      )}

      {/* ─── GitHub-Inspired Danger Header ─── */}
      <DangerZoneHeader dangerZoneTab={dangerZoneTab} />

      {/* ─── TAB 1: PROMOTED PRODUCTS DANGER CONTROLS ─── */}
      {activeTab === "products" && (
        <ProductsDangerTab dangerZoneTab={dangerZoneTab} />
      )}

      {/* ─── TAB 2: PROMO COUPONS DANGER CONTROLS ─── */}
      {activeTab === "coupons" && (
        <CouponsDangerTab dangerZoneTab={dangerZoneTab} />
      )}

      {/* ─── GITHUB DANGER ZONE CONFIRMATION MODAL (Single Deletion Only) ─── */}
      {confirmModal.isOpen && (
        <ConfirmDeleteDialog
          isLight={isLight}
          confirmModal={confirmModal}
          setConfirmModal={setConfirmModal}
          handleConfirmDelete={handleConfirmDelete}
        />
      )}

      {/* ─── EDIT PROMO COUPON MODAL ─── */}
      {editCouponModal.isOpen && (
        <EditPromoCouponFields
          isLight={isLight}
          editCouponModal={editCouponModal}
          setEditCouponModal={setEditCouponModal}
          handleSaveEditCoupon={handleSaveEditCoupon}
        />
      )}

      {/* ─── CREATE / REQUEST CUSTOM COUPON MODAL ─── */}
      {showRequestCouponModal && (
        <CreateRequestCustomFields dangerZoneTab={dangerZoneTab} />
      )}

      {/* ─── ADD PRODUCT TO TRACKING MODAL ─── */}
      {isAddModalOpen && (
        <AddTrackingProductModal dangerZoneTab={dangerZoneTab} />
      )}
    </div>
  );
}
