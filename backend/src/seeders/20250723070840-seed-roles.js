"use strict";
const seedId = require("../helper/constants");

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert("roles", [
      {
        id: seedId.roles.adminRoleId,
        role: "admin",
        created_at: new Date(),
        updated_at: new Date(),
        deleted_at: null,
      },
      {
        id: seedId.roles.userRoleId,
        role: "user",
        created_at: new Date(),
        updated_at: new Date(),
        deleted_at: null,
      },
    ]);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete("roles", null, {});
  },
};
