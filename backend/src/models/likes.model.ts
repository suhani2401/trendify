import {
  AllowNull,
  BelongsTo,
  Column,
  DataType,
  Default,
  ForeignKey,
  Model,
  PrimaryKey,
  Table,
} from "sequelize-typescript";
import User from "./users.model";
import Post from "./posts.model";
import Comment from "./comments.model";

@Table({
  tableName: "likes",
  timestamps: true,
  paranoid: true,
  underscored: true,
  createdAt: "created_at",
  updatedAt: "updated_at",
  deletedAt: "deleted_at",
})
export default class Like extends Model {
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column(DataType.UUID)
  id!: string;

  @ForeignKey(() => User)
  @AllowNull(false)
  @Column(DataType.UUID)
  user_id!: string;

  @AllowNull(false)
  @Column(DataType.UUID)
  likeable_id!: string;

  @AllowNull(false)
  @Column(DataType.STRING)
  likeable_type!: "post" | "comment";

  @BelongsTo(() => User, { foreignKey: "user_id" })
  user!: User;

  @BelongsTo(() => Post, { foreignKey: "likeable_id", constraints: false })
  likeable_post!: Post;

  @BelongsTo(() => Comment, { foreignKey: "likeable_id", constraints: false })
  likeable_comment!: Comment;
}
