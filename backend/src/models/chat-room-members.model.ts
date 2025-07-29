import { AllowNull, BelongsTo, Column, DataType, Default, ForeignKey, Model, PrimaryKey, Table } from "sequelize-typescript";
import ChatRoom from "./chat-room.model";
import User from "./users.model";

@Table({
  tableName: "chat_room_members",
  paranoid: true,
  underscored: true,
  timestamps: true,
  createdAt: "created_at",
  updatedAt: "updated_at",
  deletedAt: "deleted-at",
})
export default class ChatRoomMember extends Model {
  @PrimaryKey
  @ForeignKey(() => ChatRoom)
  @AllowNull(false)
  @Column(DataType.UUID)
  room_id!: string;

  @PrimaryKey
  @ForeignKey(() => User)
  @AllowNull(false)
  @Column(DataType.UUID)
  user_id!: string;

  @BelongsTo(() => User, { foreignKey: "user_id" })
  user!: User;

  @BelongsTo(() => ChatRoom, { foreignKey: "room_id" })
  chat_room!: ChatRoom;
}