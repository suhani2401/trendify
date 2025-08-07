import { ChatService } from "@/modules/chat/chat.services";
import { MessagePayload } from "@/types";
import { logger } from "@/utils/logger";
import { Socket, Server } from "socket.io";

const chatService = new ChatService();

export const chatSocket = (io: Server) => {
  io.on("connection", (socket: Socket) => {
    logger.info(`new Socket connected: ${socket.id}`);

    // 1. Get or create room and return to client
    socket.on(
      "get-create-room",
      async (sender_id: string, receiver_id: string) => {
        logger.info(`create_room ${sender_id} ${receiver_id}`);
        try {
          const room_id = await chatService.getRoomId(sender_id, receiver_id);
          socket.emit("room-created", { room_id });
        } catch (error) {
          logger.error(`Error getting room: ${error}`);
          socket.emit("error", "Failed to get or create room");
        }
      }
    );

    // 2. Join room and send old messages
    socket.on("join-room", async (room_id: string) => {
      logger.info(`join_room ${room_id}`);
      socket.join(room_id);
      try {
        const messages = await chatService.getMessagesByRoomId(room_id);
        socket.emit("load-messages", messages);
      } catch (error) {
        logger.error(`Error Loading messages: ${error}`);
        socket.emit("error", "Failed to load messages");
      }
    });

    // 3. Send new message
    socket.on("send-messages", async (data: MessagePayload) => {
      const { sender_id, room_id, message } = data;
      logger.info(`send_data ${data}`);
      try {
        const newMessage = await chatService.sendMessages({
          sender_id,
          room_id,
          message,
        });
        io.to(room_id).emit("receive-messages", newMessage); 
      } catch (error) {
        logger.error(`Error Send messages: ${error}`);
        socket.emit("error", "Failed to send messages");
      }
    });

    //disconnect socket
    socket.on("disconnect", () => {
      logger.info(`Socket disconnected: ${socket.id}`);
    });
  });
};
