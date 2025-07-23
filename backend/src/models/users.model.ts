import {
  AllowNull,
  BeforeCreate,
  BelongsTo,
  Column,
  DataType,
  Default,
  ForeignKey,
  HasOne,
  Model,
  PrimaryKey,
  Table,
  Unique,
} from "sequelize-typescript";
import Role from "@/models/roles.model";
import UserSettings from "@/models/user-settings.model";
import bcrypt from "bcrypt";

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
  @Column({ type: DataType.STRING, defaultValue: null })
  fname?: string;

  @AllowNull(true)
  @Column({ type: DataType.STRING, defaultValue: null })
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
  @Column({ type: DataType.STRING, defaultValue: null })
  bio?: string;

  @ForeignKey(() => Role)
  @Column(DataType.UUID)
  role_id!: string;

  @AllowNull(false)
  @Column({ type: DataType.STRING, defaultValue: "Asia/Calcutta" })
  timezone!: string;

  @BelongsTo(() => Role)
  role!: Role;

  @HasOne(() => UserSettings)
  settings!: UserSettings;

  @BeforeCreate
  static async hashPassword(instance: User) {
    instance.password = await bcrypt.hash(instance.password, 10);
  }
}
