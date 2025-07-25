import {
  AllowNull,
  BelongsTo,
  Column,
  DataType,
  ForeignKey,
  Model,
  PrimaryKey,
  Table,
} from "sequelize-typescript";
import Role from "@/models/roles.model";
import Permission from "@/models/permissions.model";

@Table({
  tableName: "role_permission",
  timestamps: true,
  paranoid: true,
  underscored: true,
  createdAt: "created_at",
  updatedAt: "updated_at",
  deletedAt: "deleted_at",
})
export default class RolePermission extends Model {
  @PrimaryKey
  @ForeignKey(() => Role)
  @Column(DataType.UUID)
  role_id!: string;

  @PrimaryKey
  @ForeignKey(() => Permission)
  @Column(DataType.UUID)
  permission_id!: string;

  @BelongsTo(() => Role, { foreignKey: "role_id" })
  role!: Role;

  @BelongsTo(() => Permission, { foreignKey: "permission_id" })
  permission!: Permission;
}
