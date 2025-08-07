import db from "@/models";
import { BaseRepository } from "@/utils/base.repository";
import { literal, Op } from "sequelize";

//ChatRoom   ChatRoomMember   Message
export class ChatRepository {
  private ChatRoom: BaseRepository<typeof db.sequelize.models.ChatRoom>;
  private ChatRoomMember: BaseRepository<
    typeof db.sequelize.models.ChatRoomMember
  >;
  private Message: BaseRepository<typeof db.sequelize.models.Message>;
  constructor() {
    this.ChatRoom = new BaseRepository(db.sequelize.models.ChatRoom);
    this.ChatRoomMember = new BaseRepository(
      db.sequelize.models.ChatRoomMember
    );
    this.Message = new BaseRepository(db.sequelize.models.Message);
  }

  async getRoom(
    user_a_id: string,
    user_b_id: string
  ): Promise<typeof db.sequelize.models.ChatRoom> {
    try {
      return this.ChatRoom.findOneFromData({
        where: { user_a_id, user_b_id },
      });
    } catch (error) {
      throw new Error("Failed to get room");
    }
  }

  async createRoom(
    user_a_id: string,
    user_b_id: string
  ): Promise<typeof db.sequelize.models.ChatRoom> {
    try {
      return this.ChatRoom.createData({ user_a_id, user_b_id });
    } catch (error) {
      throw new Error("Failed to create room");
    }
  }

  async getMessagesByRoomId(
    room_id: string
  ): Promise<(typeof db.sequelize.models.Message)[]> {
    try {
      return await this.Message.findAllData({
        where: { room_id },
        include: [
          {
            model: db.sequelize.models.User,
            attributes: ["username"],
            include: [
              { model: db.sequelize.models.Media, attributes: ["media_url"] },
            ],
          },
        ],
      });
    } catch (error) {
      throw new Error("Failed to get messages by room_id");
    }
  }

  async addMessages(
    messageDetails: Partial<typeof db.sequelize.models.Message>
  ): Promise<typeof db.sequelize.models.Message> {
    try {
      return await this.Message.createData(messageDetails);
    } catch (error) {
      throw new Error("Failed to add messages");
    }
  }
}
