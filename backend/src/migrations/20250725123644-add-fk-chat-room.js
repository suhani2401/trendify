'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.addConstraint("chat_room", {
      fields: ["created_by"],
      type: "foreign key",
      name: "fk_chat_room_users",
      references: {
        table: "users",
        field: "user_id",
      },
      onDelete: "SET NULL",
      onUpdate: "CASCADE",
    });
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.removeConstraint(
      "chat_room",
      "fk_chat_room_users"
    );
  }
};
