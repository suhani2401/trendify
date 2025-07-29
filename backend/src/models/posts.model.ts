import { allow } from "joi";
import {
  AllowNull,
  BelongsTo,
  Column,
  DataType,
  Default,
  ForeignKey,
  HasMany,
  Model,
  PrimaryKey,
  Table,
} from "sequelize-typescript";
import User from "./users.model";
import Comment from "./comments.model";
import Like from "./likes.model";
import Media from "./media.model";

@Table({
  tableName: "posts",
  timestamps: true,
  paranoid: true,
  underscored: true,
  createdAt: "created_at",
  updatedAt: "updated_at",
  deletedAt: "deleted_at",
})
export default class Post extends Model {
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column(DataType.UUID)
  id!: string;

  @ForeignKey(() => Post)
  @AllowNull(true)
  @Default(null)
  @Column(DataType.UUID)
  repost_id!: string;

  @ForeignKey(() => User)
  @AllowNull(false)
  @Column(DataType.UUID)
  user_id!: string;

  @AllowNull(true)
  @Default(null)
  @Column(DataType.TEXT)
  caption!: string;

  @BelongsTo(() => User, { foreignKey: "user_id" })
  user!: User;

  @BelongsTo(() => Post, { foreignKey: "repost_id" })
  reposted_post!: Post;

  @HasMany(() => Comment, { foreignKey: "post_id" })
  comments!: Comment[];

  @HasMany(() => Like, {
    foreignKey: "likeable_id",
    scope: { likeable_type: "post" },
    constraints: false,
  })
  likes?: Like[];

  @HasMany(() => Media, {
    foreignKey: "target_id",
    scope: { target_type: "post" },
    constraints: false,
  })
  post_media!: Media[];
}
