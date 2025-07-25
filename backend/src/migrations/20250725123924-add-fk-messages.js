'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.addConstraint("messages", {
      fields: ["sender_id"],
      type: "foreign key",
      name: "fk_messages_users",
      references: {
        table: "users",
        field: "user_id",
      },
      onDelete: "SET NULL",
      onUpdate: "CASCADE",
    });

    await queryInterface.addConstraint("messages", {
      fields: ["room_id"],
      type: "foreign key",
      name: "fk_messages_chat_room",
      references: {
        table: "chat_room",
        field: "id",
      },
      onDelete: "CASCADE",
      onUpdate: "CASCADE",
    });
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.removeConstraint("messages", "fk_messages_users");
    await queryInterface.removeConstraint("messages", "fk_messages_chat_room");
  }
};
