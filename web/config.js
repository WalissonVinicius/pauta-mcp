// Endereço público do conector. O editor também funciona como site estático independente.
export const API_URL = ["localhost", "127.0.0.1"].includes(location.hostname)
  ? "http://127.0.0.1:4319"
  : "https://oulecxepvvitqkksgjet.supabase.co/functions/v1/pauta-api";
export const MCP_URL = API_URL + "/mcp";
