
const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization"
};

function response(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      ...corsHeaders,
      "Content-Type": "application/json"
    }
  });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (request.method === "OPTIONS") {
      return new Response(null, { headers: corsHeaders });
    }

    if (url.pathname === "/api/health" && request.method === "GET") {
      return response({
        success: true,
        app: "STOCKIFY AI",
        status: "online",
        version: "1.0.0",
        message: "Backend berhasil terhubung."
      });
    }

    if (url.pathname === "/api/chat" && request.method === "POST") {
      try {
        const body = await request.json();

        if (!body.message || typeof body.message !== "string") {
          return response({
            success: false,
            message: "Pesan tidak boleh kosong."
          }, 400);
        }

        return response({
          success: true,
          app: "STOCKIFY AI",
          message: "Pesan berhasil diterima.",
          received: body.message,
          ai_status: "Belum dikonfigurasi"
        });
      } catch {
        return response({
          success: false,
          message: "Format permintaan tidak valid."
        }, 400);
      }
    }

    return response({
      success: false,
      message: "Endpoint tidak ditemukan."
    }, 404);
  }
};
