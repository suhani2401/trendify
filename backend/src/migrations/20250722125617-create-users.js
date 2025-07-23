"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("users", {
      user_id: {
        type: Sequelize.STRING,
        allowNull: false,
        primaryKey: true,
        defaultValue: Sequelize.UUIDV4,
      },
      username: { type: Sequelize.STRING, allowNull: false, unique: true },
      fname: { type: Sequelize.STRING, allowNull: true, defaultValue: null },
      lname: { type: Sequelize.STRING, allowNull: true, defaultValue: null },
      email: { type: Sequelize.STRING, allowNull: false, unique: true },
      phone_no: { type: Sequelize.STRING, allowNull: false },
      password: { type: Sequelize.STRING, allowNull: false },
      bio: { type: Sequelize.STRING, allowNull: true, defaultValue: null },
      role_id: { type: Sequelize.STRING, allowNull: false },
      timezone: { type: Sequelize.STRING, allowNull: false, defaultValue: "Asia/Calcutta" },
      created_at: { type: Sequelize.DATE, allowNull: false },
      updated_at: { type: Sequelize.DATE, allowNull: false },
      deleted_at: { type: Sequelize.DATE, allowNull: true },
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable("users");
  },
};
