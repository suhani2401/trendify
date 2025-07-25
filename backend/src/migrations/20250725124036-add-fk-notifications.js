"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.addConstraint("notifications", {
      fields: ["user_id"],
      type: "foreign key",
      name: "fk_notifications_user_id",
      references: {
        table: "users",
        field: "user_id",
      },
      onDelete: "CASCADE",
      onUpdate: "CASCADE",
    });

    await queryInterface.addConstraint("notifications", {
      fields: ["sender_id"],
      type: "foreign key",
      name: "fk_notifications_sender_id",
      references: {
        table: "users",
        field: "user_id",
      },
      onDelete: "SET NULL",
      onUpdate: "CASCADE",
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.removeConstraint(
      "notifications",
      "fk_notifications_user_id"
    );
    await queryInterface.removeConstraint(
      "notifications",
      "fk_notifications_sender_id"
    );
  },
};
