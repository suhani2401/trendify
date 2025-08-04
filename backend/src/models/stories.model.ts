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
import Media from "./media.model";

@Table({
  tableName: "stories",
  timestamps: true,
  paranoid: true,
  underscored: true,
  createdAt: "created_at",
  updatedAt: "updated_at",
  deletedAt: "deleted_at",
})
export default class Story extends Model {
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column(DataType.UUID)
  id!: string;

  @ForeignKey(() => User)
  @AllowNull(false)
  @Column(DataType.UUID)
  user_id!: string;

  @AllowNull(false)
  @Column(DataType.DATE)
  expires_at!: Date;

  @BelongsTo(() => User, { foreignKey: "user_id" })
  user!: User;

  @HasMany(() => Media, {
    foreignKey: "target_id",
    scope: { target_type: "story" },
    constraints: false,
  })
  story_media!: Media[];
}
