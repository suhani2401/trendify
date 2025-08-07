"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("chat_room", {
      id: {
        type: Sequelize.STRING,
        primaryKey: true,
        defaultValue: Sequelize.UUIDV4,
      },
      user_a_id: {
        type: Sequelize.STRING,
        allowNull: true,
        defaultValue: null,
      },
      user_b_id: {
        type: Sequelize.STRING,
        allowNull: true,
        defaultValue: null,
      },
      is_group: {
        type: Sequelize.BOOLEAN,
        allowNull: false,
        defaultValue: false,
      },
      name: { type: Sequelize.STRING, allowNull: true, defaulwtValue: null },
      created_by: { type: Sequelize.STRING, allowNull: true, defaultValue: null },
      created_at: { type: Sequelize.DATE, allowNull: false },
      updated_at: { type: Sequelize.DATE, allowNull: false },
      deleted_at: { type: Sequelize.DATE, allowNull: true },
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable("chat_room");

  },
};
