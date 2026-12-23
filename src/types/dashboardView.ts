// View models for the dashboard overview on /dashboard/dashboard.
// Produced from the raw GET /customer/dashboard, GET /order-statuses and
// GET /customer/orders/{id}/tracking payloads by src/helpers/Dashboard/map*.ts;
// components never read the snake_case API fields directly.

export type * from "@/types/dashboardView/statusTone";
export type * from "@/types/dashboardView/overviewBenefit";
export type * from "@/types/dashboardView/overviewWarranty";
