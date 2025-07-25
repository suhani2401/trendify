import {
  AllowNull,
  BeforeCreate,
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
  Unique,
} from "sequelize-typescript";
import Role from "@/models/roles.model";
import UserSettings from "@/models/user-settings.model";
import bcrypt from "bcrypt";
import BlockedUsers from "./blocked-users.model";
import Comments from "./comments.model";
import Likes from "./likes.model";
import Followers from "./followers.model";
import Stories from "./stories.model";
import ChatRoom from "./chat-room.model";
import ChatRoomMembers from "./chat-room-members.model";
import Messages from "./messages.model";
import Post from "./posts.model";
import Notification from "./notifications.model";

@Table({
  tableName: "users",
  timestamps: true,
  paranoid: true,
  underscored: true,
  createdAt: "created_at",
  updatedAt: "updated_at",
  deletedAt: "deleted_at",
})
export default class User extends Model {
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column(DataType.UUID)
  user_id!: string;

  @AllowNull(false)
  @Unique
  @Column(DataType.STRING)
  username!: string;

  @AllowNull(true)
  @Default(null)
  @Column(DataType.STRING)
  fname?: string;

  @AllowNull(true)
  @Default(null)
  @Column(DataType.STRING)
  lname?: string;

  @AllowNull(false)
  @Unique
  @Column(DataType.STRING)
  email!: string;

  @AllowNull(false)
  @Column(DataType.STRING)
  phone_no!: string;

  @AllowNull(false)
  @Column(DataType.STRING)
  password!: string;

  @AllowNull(true)
  @Default(null)
  @Column(DataType.STRING)
  bio?: string;

  @ForeignKey(() => Role)
  @Column(DataType.UUID)
  role_id!: string;

  @AllowNull(false)
  @Default("Asia/Calcutta")
  @Column(DataType.STRING)
  timezone!: string;

  @BelongsTo(() => Role, { foreignKey: "role_id" })
  role!: Role;

  @HasOne(() => UserSettings, { foreignKey: "user_id" })
  settings!: UserSettings;

  @BelongsToMany(() => User, () => BlockedUsers, "user_id", "blocked_user_id")
  blockedUsers!: User[];

  @BelongsToMany(() => User, () => BlockedUsers, "blocked_user_id", "user_id")
  blockedByUsers!: User[];

  @HasMany(() => Post, { foreignKey: "user_id" })
  posts!: Post[];

  @HasMany(() => Comments, { foreignKey: "user_id" })
  comments!: Comments[];

  @HasMany(() => Likes, { foreignKey: "user_id" })
  likes!: Likes[];

  @BelongsToMany(() => User, () => Followers, "follower_id", "following_id")
  followers!: User[];

  @BelongsToMany(() => User, () => Followers, "following_id", "follower_id")
  following!: User[];

  @HasMany(() => Stories, { foreignKey: "user_id" })
  stories!: Stories[];

  @BelongsToMany(() => ChatRoom, () => ChatRoomMembers, "user_id", "room_id")
  chat_rooms!: ChatRoom[];

  @HasMany(() => Messages, { foreignKey: "sender_id" })
  messages!: Messages[];

  @HasMany(() => Notification, "user_id")
  receivedNotifications!: Notification[];

  @HasMany(() => Notification, "sender_id")
  sentNotifications!: Notification[];

  @BeforeCreate
  static async hashPassword(instance: User) {
    instance.password = await bcrypt.hash(instance.password, 10);
  }
}
