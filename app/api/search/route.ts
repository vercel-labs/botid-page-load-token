import { jwtVerify } from "jose";
import { cookies } from "next/headers";

const JWT_SECRET = new TextEncoder().encode(
  process.env.JWT_SECRET || "your-secret-key-change-in-production"
);

export async function POST(request: Request) {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("botid-token");

    if (!token) {
      return Response.json(
        {
          success: false,
          message: "No authentication token found",
        },
        { status: 401 }
      );
    }

    try {
      const { payload } = await jwtVerify(token.value, JWT_SECRET);

      // Allow access regardless of bot status - token presence indicates BotID check was performed
      // You can add additional logic here based on payload.isBot if needed

      const { query } = await request.json();

      if (!query || typeof query !== "string") {
        return Response.json(
          {
            success: false,
            message: "Query parameter is required",
          },
          { status: 400 }
        );
      }

      // Here you would implement your actual search logic
      // For now, we'll return a mock response
      const searchResults = [
        {
          id: 1,
          title: `Search result for "${query}"`,
          description: "This is a mock search result",
          url: `https://example.com/search?q=${encodeURIComponent(query)}`,
        },
        {
          id: 2,
          title: `Another result for "${query}"`,
          description: "This is another mock search result",
          url: `https://example.com/search2?q=${encodeURIComponent(query)}`,
        },
      ];

      return Response.json({
        success: true,
        query,
        results: searchResults,
        isBot: payload.isBot,
        timestamp: new Date().toISOString(),
      });
    } catch (jwtError) {
      return Response.json(
        {
          success: false,
          message: "Invalid or expired token",
        },
        { status: 401 }
      );
    }
  } catch (error) {
    console.error("Error in search:", error);
    return Response.json(
      {
        success: false,
        message: "Internal server error",
      },
      { status: 500 }
    );
  }
}