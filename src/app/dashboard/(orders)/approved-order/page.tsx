import OrderStatusList from "@/Components/Dashboard/OrderStatusList";

export default function ApprovedOrdersPage() {
  return <OrderStatusList statusCode={4} title="Approve Orders" />;
}
