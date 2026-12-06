require("dotenv").config({ path: "../config/.env" });
const WebSocket = require("ws");

const username = process.env.LIVE_USERNAME;

if (!username) {
  console.error("Falta LIVE_USERNAME en src/config/.env");
  process.exit(1);
}

// Servidor para enviar eventos a la interfaz móvil
const wss = new WebSocket.Server({ port: 8080 });

function broadcastEvent(type, payload) {
  const message = JSON.stringify({
    type,
    payload,
    timestamp: new Date().toISOString()
  });

  wss.clients.forEach((client) => {
    if (client.readyState === WebSocket.OPEN) {
      client.send(message);
    }
  });
}

console.log(`Iniciando lector en vivo para @${username} en ws://localhost:8080`);

// Aquí conectarás tu librería de eventos del directo (chat, likes, regalos)
// Ejemplo:
// broadcastEvent("chat", { user: "usuario_demo", comment: "¡Hola desde el chat!" });
