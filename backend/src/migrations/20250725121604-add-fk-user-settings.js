"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.addConstraint("user_settings", {
      fields: ["user_id"],
      type: "foreign key",
      name: "fk_user_settings_users",
      references: {
        table: "users",
        field: "user_id",
      },
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.removeConstraint(
      "user_settings",
      "fk_user_settings_users",
      {
        type: "foreign key",
        name: "fk_user_settings_users",
      }
    );
  },
};
