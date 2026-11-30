import OrdersClient from "@/components/dashboard/dashboardAdmin/orders/OrdersClient";

export const dynamic = "force-dynamic";

async function getOrders() {
  try {
    const API_URL = process.env.NEXT_PUBLIC_API_URL;

    const response = await fetch(`${API_URL}/api/order`, {
      cache: "no-store",
    });

    if (!response.ok) {
      throw new Error("Failed to fetch orders");
    }

    const data = await response.json();

    return data.orders || [];
  } catch (error) {
    console.error("Orders Fetch Error:", error);
    return null;
  }
}

export default async function OrdersPage() {
  const orders = await getOrders();

  return <OrdersClient initialOrders={orders || []} error={!orders} />;
}
