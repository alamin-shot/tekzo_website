import { useState, useEffect } from "react";
import { deleteSellRequest, getSellRequests } from "@/services/customer/sellRequest.service";
import { rec, errMessage, fieldsOf, filterList } from "@/lib/json";

export function useMySellRequests() {
  const [requests, setRequests] = useState<unknown>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<unknown>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState<unknown>(1);
  const [deletingId, setDeletingId] = useState<unknown>(null);
  const [deleteTarget, setDeleteTarget] = useState<unknown>(null);

  useEffect(() => {
    const fetchRequests = async () => {
      try {
        setLoading(true);
        setError(null);
        const res = await getSellRequests(currentPage);
        setRequests(rec(rec(res)?.data)?.data ?? []);
        setTotalPages(rec(rec(res)?.data)?.last_page ?? 1);
      } catch (err) {
        setError(errMessage(err) || "Failed to load your listings.");
      } finally {
        setLoading(false);
      }
    };
    fetchRequests();
  }, [currentPage]);

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    const id = fieldsOf(deleteTarget).id;
    setDeletingId(id);
    try {
      await deleteSellRequest(String(id));
      setRequests((prev: unknown) => filterList(prev, (r) => fieldsOf(r).id !== id));
      setDeleteTarget(null);
    } catch (err) {
      setError(errMessage(err) || "Failed to delete listing.");
    } finally {
      setDeletingId(null);
    }
  };

  return {
    loading, requests, currentPage, totalPages, error, setDeleteTarget, deletingId,
    deleteTarget, confirmDelete, setCurrentPage,
  };
}
