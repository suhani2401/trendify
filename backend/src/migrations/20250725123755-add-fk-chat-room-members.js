'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.addConstraint("chat_room_members", {
      fields: ["room_id"],
      type: "foreign key",
      name: "fk_chat_room_members_chat_room",
      references: {
        table: "chat_room",
        field: "id",
      },
      onDelete: "CASCADE",
      onUpdate: "CASCADE",
    });

    await queryInterface.addConstraint("chat_room_members", {
      fields: ["user_id"],
      type: "foreign key",
      name: "fk_chat_room_members_users",
      references: {
        table: "users",
        field: "user_id",
      },
      onDelete: "CASCADE",
      onUpdate: "CASCADE",
    });
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.removeConstraint(
      "chat_room_members",
      "fk_chat_room_members_chat_room"
    );
    await queryInterface.removeConstraint(
      "chat_room_members",
      "fk_chat_room_members_users"
    );
  }
};
