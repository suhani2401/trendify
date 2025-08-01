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
import Post from "./posts.model";
import User from "./users.model";
import Like from "./likes.model";

@Table({
  tableName: "comments",
  timestamps: true,
  paranoid: true,
  underscored: true,
  createdAt: "created_at",
  updatedAt: "updated_at",
  deletedAt: "deleted_at",
})
export default class Comment extends Model {
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column(DataType.UUID)
  id!: string;

  @ForeignKey(() => Comment)
  @AllowNull(true)
  @Default(null)
  @Column(DataType.UUID)
  parent_comment_id!: string;

  @ForeignKey(() => Post)
  @AllowNull(false)
  @Column(DataType.UUID)
  post_id!: string;

  @ForeignKey(() => User)
  @AllowNull(false)
  @Column(DataType.UUID)
  user_id!: string;

  @AllowNull(false)
  @Column(DataType.TEXT)
  comment_text!: string;

  @BelongsTo(() => Post, { foreignKey: "post_id" })
  post!: Post;

  @BelongsTo(() => User, { foreignKey: "user_id" })
  user!: User;

  @BelongsTo(() => Comment, { foreignKey: "parent_comment_id" })
  parent_comment!: Comment;

  @HasMany(() => Comment, { foreignKey: "parent_comment_id" })
  child_comments!: Comment[];

  @HasMany(() => Like, {
    foreignKey: "likeable_id",
    scope: { likeable_type: "comment" },
    constraints: false,
  })
  likes?: Like[];
}
