import { io } from 'socket.io-client';

const rawSocketUrl = import.meta.env.VITE_SOCKET_URL;
const isLocalSocket = rawSocketUrl && (rawSocketUrl.includes('localhost') || rawSocketUrl.includes('127.0.0.1'));
export const IS_SOCKET_ENABLED = import.meta.env.PROD
  ? Boolean(rawSocketUrl && !isLocalSocket)
  : true;

const SOCKET_URL = import.meta.env.PROD
  ? (IS_SOCKET_ENABLED ? rawSocketUrl : '')
  : (rawSocketUrl || 'http://localhost:5000');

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
