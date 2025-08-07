import { logger } from "@/utils/logger";
import { ChatRepository } from "./chat.repository";
import { MessagePayload } from "@/types";

export class ChatService {
  constructor(private chatRepo = new ChatRepository()) { }
  
  async getRoomId(sender_id: string, receiver_id: string) {
    try {
      const user_a_id = sender_id < receiver_id ? sender_id : receiver_id;
      const user_b_id = sender_id < receiver_id ? receiver_id : sender_id;

      const room = await this.chatRepo.getRoom(user_a_id, user_b_id);
      if (room) return room.id;
      else {
        const createRoom = await this.chatRepo.createRoom(user_a_id, user_b_id);
        return createRoom.id;
      }
    } catch (error) {
      throw new Error(`Chat Service Error: ${error}`);
    }
  }

  async getMessagesByRoomId(room_id: string) {
    try {
      return await this.chatRepo.getMessagesByRoomId(room_id);
    } catch (error) {
      throw new Error(`Chat Service Error: ${error}`);
    }
  }

  async sendMessages({sender_id, room_id, message}: MessagePayload){
    try {
      return await this.chatRepo.addMessages({sender_id, room_id, message});
    } catch (error) {
      throw new Error(`Chat Service Error: ${error}`);
    }
  }
}
