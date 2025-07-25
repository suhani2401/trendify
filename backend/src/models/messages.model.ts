import { AllowNull, BelongsTo, Column, DataType, Default, ForeignKey, Model, PrimaryKey, Table } from "sequelize-typescript";
import User from "./users.model";
import ChatRoom from "./chat-room.model";

@Table({
  tableName: 'messages',
  timestamps: true,
  paranoid: true,
  underscored: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at',
  deletedAt: 'deleted_at'
})
export default class Messages extends Model {
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column(DataType.UUID)
  id!: string;

  @ForeignKey(() => User)
  @AllowNull(false)
  @Column(DataType.UUID)
  sender_id!: string;

  @ForeignKey(() => ChatRoom)
  @AllowNull(false)
  @Column(DataType.UUID)
  room_id!: string;

  @AllowNull(false)
  @Column(DataType.TEXT)
  message!: string;

  @BelongsTo(() => User, { foreignKey: "sender_id" })
  sender!: User;

  @BelongsTo(() => ChatRoom, { foreignKey: "room_id" })
  room!: ChatRoom;

}