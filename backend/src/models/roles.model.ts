import {
  AllowNull,
  BelongsToMany,
  Column,
  DataType,
  Default,
  ForeignKey,
  HasMany,
  Model,
  PrimaryKey,
  Table,
  Unique,
} from "sequelize-typescript";
import User from "@/models/users.model";
import Permission from "@/models/permissions.model";
import RolePermission from "@/models/role-permission.model";

@Table({
  tableName: "roles",
  timestamps: true,
  paranoid: true,
  underscored: true,
  createdAt: "created_at",
  updatedAt: "updated_at",
  deletedAt: "deleted_at",
})
export default class Role extends Model {
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column(DataType.UUID)
  id!: string;

  @AllowNull(false)
  @Unique
  @Column(DataType.STRING)
  role!: string;

  @HasMany(() => User, {foreignKey: "role_id"})
  users!: User[];

  @BelongsToMany(() => Permission, () => RolePermission, "role_id", "permission_id")
  permissions!: Permission[];
}
