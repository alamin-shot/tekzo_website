import { useDangerZoneTabData } from "@/hooks/Affiliate/Tabs/DangerZoneTab/useDangerZoneTabData";
import { useDangerZoneTabFilteredProducts } from "@/hooks/Affiliate/Tabs/DangerZoneTab/useDangerZoneTabFilteredProducts";
import { useDangerZoneTabConfirmDelete } from "@/hooks/Affiliate/Tabs/DangerZoneTab/useDangerZoneTabConfirmDelete";
import { useDangerZoneTabOpenEditCouponModal } from "@/hooks/Affiliate/Tabs/DangerZoneTab/useDangerZoneTabOpenEditCouponModal";
import { useDangerZoneTabSaveEditCoupon } from "@/hooks/Affiliate/Tabs/DangerZoneTab/useDangerZoneTabSaveEditCoupon";
import { useDangerZoneTabCreateCouponSubmit } from "@/hooks/Affiliate/Tabs/DangerZoneTab/useDangerZoneTabCreateCouponSubmit";

export function useDangerZoneTab() {
  const dangerZoneTabData = useDangerZoneTabData();
  const {
    storeProducts, addPromotedProduct, searchQuery, promotedProducts, coupons,
    setConfirmModal, confirmModal, setEditCouponModal, editCouponModal, updateCoupon,
    updateCouponExpiry, reqCode, reqDiscountValue, reqDiscountType, reqMinOrder,
    reqMaxDiscount, reqDesc, reqHasExpiry, reqExpiresAt, setShowRequestCouponModal,
    setReqCode, setReqDesc, setReqMinOrder, setReqMaxDiscount, isDangerZoneUnlocked,
    isDangerPage, isLight, navigateTo, unlockDangerZone, setActiveTab, setSearchQuery,
    activeTab, toggleProductPromotionStatus, showRequestCouponModal, setReqDiscountType,
    setReqDiscountValue, setReqHasExpiry, setReqExpiresAt, copyToClipboard,
  } = dangerZoneTabData;
  const {
    setCreateModalLoading, filteredProducts, setProductSearchQuery, setJustAddedProduct,
    setIsAddModalOpen, createModalLoading, isAddModalOpen, justAddedProduct,
    setCopiedModalLink, copiedModalLink, productSearchInputRef, productSearchQuery,
    isSearchingProduct, productSearchResults, handleAddFromSearch, hasSearchedProduct,
  } = useDangerZoneTabFilteredProducts({ storeProducts, addPromotedProduct, searchQuery, promotedProducts });

  const {
    handleOpenDeleteSingleProduct, filteredCoupons, handleOpenDeleteSingleCoupon,
    handleConfirmDelete,
  } = useDangerZoneTabConfirmDelete({ dangerZoneTabData, confirmModal });

  const { handleOpenEditCouponModal } = useDangerZoneTabOpenEditCouponModal({ setEditCouponModal });

  const { handleSaveEditCoupon } = useDangerZoneTabSaveEditCoupon({ editCouponModal, updateCoupon, updateCouponExpiry, setEditCouponModal });

  const { getProductImage, handleCreateCouponSubmit } = useDangerZoneTabCreateCouponSubmit({ dangerZoneTabData, setCreateModalLoading });

  return {
    isDangerZoneUnlocked, isDangerPage, isLight, navigateTo, unlockDangerZone,
    setActiveTab, setSearchQuery, activeTab, promotedProducts, coupons, searchQuery,
    filteredProducts, setProductSearchQuery, setJustAddedProduct, setIsAddModalOpen,
    getProductImage, toggleProductPromotionStatus, handleOpenDeleteSingleProduct,
    filteredCoupons, setShowRequestCouponModal, handleOpenEditCouponModal,
    handleOpenDeleteSingleCoupon, confirmModal, setConfirmModal, handleConfirmDelete,
    editCouponModal, setEditCouponModal, handleSaveEditCoupon, showRequestCouponModal,
    handleCreateCouponSubmit, reqCode, setReqCode, reqDiscountType, setReqDiscountType,
    reqDiscountValue, setReqDiscountValue, reqMinOrder, setReqMinOrder, reqMaxDiscount,
    setReqMaxDiscount, reqDesc, setReqDesc, reqHasExpiry, setReqHasExpiry, reqExpiresAt,
    setReqExpiresAt, createModalLoading, isAddModalOpen, justAddedProduct, copyToClipboard,
    setCopiedModalLink, copiedModalLink, productSearchInputRef, productSearchQuery,
    isSearchingProduct, productSearchResults, handleAddFromSearch, hasSearchedProduct,
  };
}
