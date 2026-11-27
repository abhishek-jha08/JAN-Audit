// Automatically use the current origin on live servers, or localhost for local file:// testing
const isLocalFile = window.location.protocol === "file:";
const apiBaseUrl = isLocalFile ? "http://127.0.0.1:8001" : window.location.origin;

window.JanAuditConfig = Object.freeze({
  API_BASE_URL: apiBaseUrl,
  DATA_MODE: "api",
  STORAGE_PREFIX: "jan-audit:"
});
