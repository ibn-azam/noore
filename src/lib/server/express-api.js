
import { auth } from "@/lib/auth";

export async function expressApi(request, endpoint) {
  try {
    // Get JWT directly from Better Auth using the request cookies
    const { token } = await auth.api.getToken({
      headers: request.headers,
    });

    if (!token) {
      return Response.json(
        {
          success: false,
          message: "JWT token not available.",
        },
        { status: 401 }
      );
    }

    const API_URL = process.env.NEXT_PUBLIC_API_URL;

    if (!API_URL) {
      throw new Error("API_URL is not configured.");
    }

    const headers = {
      Authorization: `Bearer ${token}`,
    };

    let body;

    if (request.method !== "GET" && request.method !== "HEAD") {
      headers["Content-Type"] = "application/json";
      body = await request.text();
    }

    const response = await fetch(`${API_URL}${endpoint}`, {
      method: request.method,
      headers,
      body,
      cache: "no-store",
    });

    const responseText = await response.text();

    return new Response(responseText, {
      status: response.status,
      headers: {
        "Content-Type":
          response.headers.get("Content-Type") || "application/json",
      },
    });
  } catch (error) {
    console.error("Express API Error:", error);

    return Response.json(
      {
        success: false,
        message: error.message || "Something went wrong.",
      },
      { status: 500 }
    );
  }
}
