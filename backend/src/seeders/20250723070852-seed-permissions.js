"use strict";
const seedId = require("../helper/constants");

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert("permissions", [
      {
        id: seedId.permissions.admin.view_user,
        permission: "view_user",
        created_at: new Date(),
        updated_at: new Date(),
        deleted_at: null,
      },
      {
        id: seedId.permissions.admin.edit_user,
        permission: "edit_user",
        created_at: new Date(),
        updated_at: new Date(),
        deleted_at: null,
      },
      {
        id: seedId.permissions.admin.delete_user,
        permission: "delete_user",
        created_at: new Date(),
        updated_at: new Date(),
        deleted_at: null,
      },
      {
        id: seedId.permissions.admin.suspend_user,
        permission: "suspend_user",
        created_at: new Date(),
        updated_at: new Date(),
        deleted_at: null,
      },
      {
        id: seedId.permissions.admin.manage_roles,
        permission: "manage_roles",
        created_at: new Date(),
        updated_at: new Date(),
        deleted_at: null,
      },
      {
        id: seedId.permissions.admin.manage_permissions,
        permission: "manage_permissions",
        created_at: new Date(),
        updated_at: new Date(),
        deleted_at: null,
      },
      {
        id: seedId.permissions.admin.send_notifications,
        permission: "send_notifications",
        created_at: new Date(),
        updated_at: new Date(),
        deleted_at: null,
      },
      {
        id: seedId.permissions.users.view_others_profile,
        permission: "view_others_profile",
        created_at: new Date(),
        updated_at: new Date(),
        deleted_at: null,
      },
      {
        id: seedId.permissions.users.edit_own_profile,
        permission: "edit_own_profile",
        created_at: new Date(),
        updated_at: new Date(),
        deleted_at: null,
      },
      {
        id: seedId.permissions.users.delete_own_account,
        permission: "delete_own_account",
        created_at: new Date(),
        updated_at: new Date(),
        deleted_at: null,
      },
      {
        id: seedId.permissions.users.edit_own_post,
        permission: "edit_own_post",
        created_at: new Date(),
        updated_at: new Date(),
        deleted_at: null,
      },
      {
        id: seedId.permissions.users.delete_own_post,
        permission: "delete_own_post",
        created_at: new Date(),
        updated_at: new Date(),
        deleted_at: null,
      },
      {
        id: seedId.permissions.users.edit_own_comment,
        permission: "edit_own_comment",
        created_at: new Date(),
        updated_at: new Date(),
        deleted_at: null,
      },
      {
        id: seedId.permissions.users.delete_own_comment,
        permission: "delete_own_comment",
        created_at: new Date(),
        updated_at: new Date(),
        deleted_at: null,
      },
      {
        id: seedId.permissions.users.edit_own_message,
        permission: "edit_own_message",
        created_at: new Date(),
        updated_at: new Date(),
        deleted_at: null,
      },
      {
        id: seedId.permissions.users.delete_own_message,
        permission: "delete_own_message",
        created_at: new Date(),
        updated_at: new Date(),
        deleted_at: null,
      },
      {
        id: seedId.permissions.users.reset_own_password,
        permission: "reset_own_password",
        created_at: new Date(),
        updated_at: new Date(),
        deleted_at: null,
      },
      {
        id: seedId.permissions.users.receive_notifications,
        permission: "receive_notifications",
        created_at: new Date(),
        updated_at: new Date(),
        deleted_at: null,
      },
    ]);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete("permissions", null, {});
  },
};
