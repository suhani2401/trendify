import { io, Socket } from "socket.io-client";

const socket: Socket = io("http://localhost:5000", {
  withCredentials: true, // if you're using cookies
});

export default socket;
