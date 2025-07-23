const {v4: uuid} = require("uuid");
module.exports = {
  roles: {
    adminRoleId: uuid(),
    userRoleId: uuid(),
  },
  permissions: {
    admin: {
      view_user: uuid(),
      edit_user: uuid(),
      delete_user: uuid(),
      suspend_user: uuid(),
      manage_roles: uuid(),
      manage_permissions: uuid(),
      send_notifications: uuid(),
    },
    users: {
      view_others_profile: uuid(),
      edit_own_profile: uuid(),
      delete_own_account: uuid(),
      edit_own_post: uuid(),
      delete_own_post: uuid(),
      edit_own_comment: uuid(),
      delete_own_comment: uuid(),
      edit_own_message: uuid(),
      delete_own_message: uuid(),
      reset_own_password: uuid(),
      receive_notifications: uuid(),
    },
  },
};
