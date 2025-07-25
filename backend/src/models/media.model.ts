import {
  AllowNull,
  Column,
  DataType,
  Default,
  Model,
  PrimaryKey,
  Table,
} from "sequelize-typescript";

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
  target_type!: string;

  @AllowNull(false)
  @Column(DataType.STRING)
  media_url!: string;

  @AllowNull(true)
  @Column(DataType.STRING)
  media_type!: string;
}
