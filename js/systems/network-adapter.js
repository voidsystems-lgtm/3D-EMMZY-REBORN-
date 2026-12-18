/**
 * Online-ready boundary for a future authoritative multiplayer service.
 * Phase 1 intentionally does not connect to a server or simulate multiplayer.
 */
export class NetworkAdapter {
  constructor() {
    this.state = "disconnected";
    this.endpoint = null;
  }
  configure(endpoint) {
    this.endpoint = endpoint;
  }
  async connect() {
    throw new Error("Multiplayer backend is not configured yet.");
  }
  disconnect() {
    this.state = "disconnected";
  }
}
