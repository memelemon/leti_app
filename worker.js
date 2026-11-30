const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type"
};

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (request.method === "OPTIONS") {
      return new Response(null, { headers: corsHeaders });
    }
    const id = env.CHAT_ROOM.idFromName("leti-public-chat");
    return env.CHAT_ROOM.get(id).fetch(request);
  }
};

export class ChatRoom {
  constructor(ctx, env) {
    this.ctx = ctx;
    this.env = env;
  }

  async fetch(request) {
    const url = new URL(request.url);

    if (url.pathname === "/messages" && request.method === "GET") {
      const messages = await this.ctx.storage.get("messages") || [];
      return Response.json({ messages }, { headers: corsHeaders });
    }

    if (url.pathname === "/ws" && request.headers.get("Upgrade") === "websocket") {
      const pair = new WebSocketPair();
      const [client, server] = Object.values(pair);
      this.ctx.acceptWebSocket(server);
      const messages = await this.ctx.storage.get("messages") || [];
      server.send(JSON.stringify({ type: "history", messages }));
      return new Response(null, { status: 101, webSocket: client });
    }

    return new Response("Not found", { status: 404, headers: corsHeaders });
  }

  async webSocketMessage(socket, rawMessage) {
    let payload;
    try {
      payload = JSON.parse(rawMessage);
    } catch {
      return;
    }

    if (payload.type !== "message" || typeof payload.text !== "string") return;
    const text = payload.text.trim().slice(0, 400);
    const author = typeof payload.author === "string" ? payload.author.trim().slice(0, 40) : "";
    if (!text || !author.startsWith("Аноним")) return;

    const now = Date.now();
    const previous = socket.deserializeAttachment?.() || {};
    if (previous.lastMessageAt && now - previous.lastMessageAt < 700) return;
    socket.serializeAttachment?.({ lastMessageAt: now });

    const messages = await this.ctx.storage.get("messages") || [];
    const message = {
      id: crypto.randomUUID(),
      author,
      text,
      createdAt: new Date(now).toISOString()
    };
    messages.push(message);
    const recent = messages.slice(-200);
    await this.ctx.storage.put("messages", recent);

    const packet = JSON.stringify({ type: "message", message });
    for (const connection of this.ctx.getWebSockets()) {
      try {
        connection.send(packet);
      } catch {
        // A disconnected tab should not interrupt delivery to others.
      }
    }
  }

  webSocketClose(socket) {
    try { socket.close(); } catch {}
  }

  webSocketError() {}
}
