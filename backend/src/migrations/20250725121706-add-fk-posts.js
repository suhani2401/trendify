'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.addConstraint("posts", {
      fields: ["user_id"],
      type: "foreign key",
      name: "fk_posts_users",
      references: {
        table: "users",
        field: "user_id",
      },
      onDelete: "CASCADE",
      onUpdate: "CASCADE",
    });

    await queryInterface.addConstraint("posts", {
      fields: ["repost_id"],
      type: "foreign key",
      name: "fk_posts_repost",
      references: {
        table: "posts",
        field: "id",
      },
      onDelete: "SET NULL",
      onUpdate: "CASCADE",
    });
    
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.removeConstraint("posts", "fk_posts_users");
    await queryInterface.removeConstraint("posts", "fk_posts_repost");
  }
};
