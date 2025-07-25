"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.addConstraint("role_permissions", {
      fields: ["role_id"],
      type: "foreign key",
      name: "fk_role_permissions_roles",
      references: {
        table: "roles",
        field: "id",
      },
      onDelete: "CASCADE",
      onUpdate: "CASCADE",
    });
    await queryInterface.addConstraint("role_permissions", {
      fields: ["permission_id"],
      type: "foreign key",
      name: "fk_role_permissions_permissions",
      references: {
        table: "permissions",
        field: "id",
      },
      onDelete: "CASCADE",
      onUpdate: "CASCADE",
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.removeConstraint(
      "role_permissions",
      "fk_role_permissions_roles",
      {
        type: "foreign key",
        name: "fk_role_permissions_roles",
      }
    );
    await queryInterface.removeConstraint(
      "role_permissions",
      "fk_role_permissions_permissions",
      {
        type: "foreign key",
        name: "fk_role_permissions_permissions",
      }
    );
  },
};
