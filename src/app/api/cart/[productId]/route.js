
import { expressApi } from "@/lib/server/express-api";

export async function PATCH(request, { params }) {
  const { productId } = await params;

  return expressApi(
    request,
    `/api/cart/${encodeURIComponent(productId)}`
  );
}

export async function DELETE(request, { params }) {
  const { productId } = await params;

  return expressApi(
    request,
    `/api/cart/${encodeURIComponent(productId)}`
  );
}
