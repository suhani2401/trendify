'use strict';
const seedId = require("../helper/constants");

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
     await queryInterface.bulkInsert("role_permissions", [
       {
         role_id: seedId.roles.adminRoleId,
         permission_id: seedId.permissions.admin.delete_user,
         created_at: new Date(),
         updated_at: new Date(),
         deleted_at: null,
       },
       {
         role_id: seedId.roles.adminRoleId,
         permission_id: seedId.permissions.admin.manage_permissions,
         created_at: new Date(),
         updated_at: new Date(),
         deleted_at: null,
       },
       {
         role_id: seedId.roles.adminRoleId,
         permission_id: seedId.permissions.admin.manage_roles,
         created_at: new Date(),
         updated_at: new Date(),
         deleted_at: null,
       },
       {
         role_id: seedId.roles.adminRoleId,
         permission_id: seedId.permissions.admin.suspend_user,
         created_at: new Date(),
         updated_at: new Date(),
         deleted_at: null,
       },
       {
         role_id: seedId.roles.userRoleId,
         permission_id: seedId.permissions.users.receive_notifications,
         created_at: new Date(),
         updated_at: new Date(),
         deleted_at: null,
       },
       {
         role_id: seedId.roles.userRoleId,
         permission_id: seedId.permissions.users.delete_own_message,
         created_at: new Date(),
         updated_at: new Date(),
         deleted_at: null,
       },
       {
         role_id: seedId.roles.userRoleId,
         permission_id: seedId.permissions.users.reset_own_password,
         created_at: new Date(),
         updated_at: new Date(),
         deleted_at: null,
       },
       {
         role_id: seedId.roles.userRoleId,
         permission_id: seedId.permissions.users.view_others_profile,
         created_at: new Date(),
         updated_at: new Date(),
         deleted_at: null,
       },
     ]);
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.bulkDelete("role_permissions", null, {});
  }
};
