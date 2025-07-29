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
import UserSetting from "@/models/user-settings.model";
import bcrypt from "bcrypt";
import BlockedUser from "./blocked-users.model";
import Comment from "./comments.model";
import Like from "./likes.model";
import Follower from "./followers.model";
import Story from "./stories.model";
import ChatRoom from "./chat-room.model";
import ChatRoomMember from "./chat-room-members.model";
import Message from "./messages.model";
import Post from "./posts.model";
import Notification from "./notifications.model";
import Media from "./media.model";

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

  @HasOne(() => UserSetting, { foreignKey: "user_id" })
  settings!: UserSetting;

  @BelongsToMany(() => User, () => BlockedUser, "user_id", "blocked_user_id")
  blocked_users!: User[];

  @BelongsToMany(() => User, () => BlockedUser, "blocked_user_id", "user_id")
  blocked_by_users!: User[];

  @HasMany(() => Post, { foreignKey: "user_id" })
  posts!: Post[];

  @HasMany(() => Comment, { foreignKey: "user_id" })
  comments!: Comment[];

  @HasMany(() => Like, { foreignKey: "user_id" })
  likes!: Like[];

  @BelongsToMany(() => User, () => Follower, "follower_id", "following_id")
  followers!: User[];

  @BelongsToMany(() => User, () => Follower, "following_id", "follower_id")
  following!: User[];

  @HasMany(() => Story, { foreignKey: "user_id" })
  stories!: Story[];

  @BelongsToMany(() => ChatRoom, () => ChatRoomMember, "user_id", "room_id")
  chat_rooms!: ChatRoom[];

  @HasMany(() => Message, { foreignKey: "sender_id" })
  messages!: Message[];

  @HasMany(() => Notification, "user_id")
  received_notifications!: Notification[];

  @HasMany(() => Notification, "sender_id")
  sent_notifications!: Notification[];

  @HasOne(() => Media, {
    foreignKey: "target_id",
    scope: { target_type: "user-profile" },
    constraints: false,
  })
  profile!: Media;

  @BeforeCreate
  static async hashPassword(instance: User) {
    instance.password = await bcrypt.hash(instance.password, 10);
  }
}
