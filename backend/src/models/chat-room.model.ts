import {
  AllowNull,
  BelongsTo,
  BelongsToMany,
  Column,
  DataType,
  Default,
  ForeignKey,
  HasMany,
  HasOne,
  Model,
  PrimaryKey,
  Table,
} from "sequelize-typescript";
import User from "./users.model";
import ChatRoomMember from "./chat-room-members.model";
import Messages from "./messages.model";
import Media from "./media.model";

@Table({
  tableName: "chat_room",
  timestamps: true,
  paranoid: true,
  underscored: true,
  createdAt: "created_at",
  updatedAt: "updated_at",
  deletedAt: "deleted_at",
})
export default class ChatRoom extends Model {
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column(DataType.UUID)
  id!: string;

  @AllowNull(true)
  @Default(null)
  @Column(DataType.UUID)
  user_a_id!: string;

  @AllowNull(true)
  @Default(null)
  @Column(DataType.UUID)
  user_b_id!: string;

  @AllowNull(false)
  @Default(false)
  @Column(DataType.BOOLEAN)
  is_group!: boolean;

  @AllowNull(true)
  @Default(null)
  @Column(DataType.STRING)
  name!: string;

  @ForeignKey(() => User)
  @AllowNull(true)
  @Default(null)
  @Column(DataType.UUID)
  created_by!: string;

  @BelongsTo(() => User, { foreignKey: "created_by" })
  creator!: User;

  @BelongsToMany(() => User, () => ChatRoomMember, "room_id", "user_id")
  members!: User[];

  @HasMany(() => Messages, { foreignKey: "room_id" })
  messages!: Messages[];

  @HasOne(() => Media, {
    foreignKey: "target_id",
    scope: { target_type: "group-profile" },
    constraints: false,
  })
  group_profile!: Media;
}
