'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.addConstraint("comments", {
      fields: ["user_id"],
      type: "foreign key",
      name: "fk_comments_users",
      references: {
        table: "users",
        field: "user_id",
      },
      onDelete: "CASCADE",
    });

    await queryInterface.addConstraint("comments", {
      fields: ["post_id"],
      type: "foreign key",
      name: "fk_comments_post",
      references: {
        table: "posts",
        field: "id",
      },
      onDelete: "CASCADE",
    });
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.removeConstraint("comments", "fk_comments_users");
    await queryInterface.removeConstraint("comments", "fk_comments_post");
  }
};
