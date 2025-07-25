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

@Table({
  tableName: "media",
  timestamps: true,
  paranoid: true,
  underscored: true,
  createdAt: "created_at",
  updatedAt: "updated_at",
  deletedAt: "deleted_at",
})
export default class Comments extends Model {
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column(DataType.UUID)
  id!: string;

  @ForeignKey(() => Comments)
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

  @BelongsTo(() => Comments, { foreignKey: "parent_comment_id" })
  parent_comment!: Comments; 

  @HasMany(() => Comments, { foreignKey: "parent_comment_id" })
  child_comments!: Comments[];
}
