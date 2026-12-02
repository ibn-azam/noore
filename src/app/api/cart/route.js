
import { expressApi } from "@/lib/server/express-api";

export async function GET(request) {
  return expressApi(request, "/api/cart");
}

export async function POST(request) {
  return expressApi(request, "/api/cart");
}
