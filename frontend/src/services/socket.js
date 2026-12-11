import { io } from 'socket.io-client';

export const IS_SOCKET_ENABLED = Boolean(import.meta.env.VITE_SOCKET_URL) || !import.meta.env.PROD;

const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || 'http://localhost:5000';

const createNoopSocket = () => {
  const listeners = new Map();
  return {
    connected: true,
    on(event, handler) {
      if (!listeners.has(event)) {
        listeners.set(event, new Set());
      }
      listeners.get(event).add(handler);
      return this;
    },
    off(event, handler) {
      if (!listeners.has(event)) return this;
      if (handler) {
        listeners.get(event).delete(handler);
      } else {
        listeners.delete(event);
      }
      return this;
    },
    emit() {
      return this;
    }
  };
};

export const socket = IS_SOCKET_ENABLED
  ? io(SOCKET_URL, {
      autoConnect: true,
      reconnection: true,
      reconnectionAttempts: 10,
      reconnectionDelay: 2000
    })
  : createNoopSocket();

export default socket;
