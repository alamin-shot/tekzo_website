"use server";

import fetchAPI from "@/services/http/fetchAPI";
import { rec } from "@/lib/json";

async function fetchWithAuth(endpoint: string): Promise<unknown> {
    try {
        const data = await fetchAPI(endpoint);
        return rec(data)?.data ?? null;
    } catch (error) {


        return null;
    }
}

export const getRecentOrder = async () => fetchWithAuth("/customer/recent-orders");
export const getStatistics = async () => fetchWithAuth("/customer/statistics");
export const getDefaultShippingAndBillingAddress = async () => fetchWithAuth("/customer/default-address");
// UPD-001: one call for the dashboard overview — { profile, statistics, recent_orders, default_addresses }
export const getDashboard = async () => fetchWithAuth("/customer/dashboard");