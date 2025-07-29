import {
  AllowNull,
  BelongsTo,
  Column,
  DataType,
  Default,
  Model,
  PrimaryKey,
  Table,
} from "sequelize-typescript";
import Post from "./posts.model";
import Stories from "./stories.model";
import ChatRoom from "./chat-room.model";
import User from "./users.model";

@Table({
  tableName: "media",
  timestamps: true,
  paranoid: true,
  underscored: true,
  createdAt: "created_at",
  updatedAt: "updated_at",
  deletedAt: "deleted_at",
})
export default class Media extends Model {
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column(DataType.UUID)
  id!: string;

  @AllowNull(false)
  @Column(DataType.UUID)
  target_id!: string;

  @AllowNull(false)
  @Column(DataType.STRING)
  target_type!: "post" | "story" | "group-profile" | "user-profile";

  @AllowNull(false)
  @Column(DataType.STRING)
  media_url!: string;

  @AllowNull(true)
  @Column(DataType.STRING)
  media_type!: "image" | "video";

  @BelongsTo(() => Post, { foreignKey: "target_id", constraints: false })
  post_media!: Post;

  @BelongsTo(() => Stories, { foreignKey: "target_id", constraints: false })
  story_media!: Stories;

  @BelongsTo(() => ChatRoom, { foreignKey: "target_id", constraints: false })
  group_profile!: ChatRoom;

  @BelongsTo(() => User, { foreignKey: "target_id", constraints: false })
  profile!: User;
}
