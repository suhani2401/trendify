"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.addConstraint("followers", {
      fields: ["follower_id"],
      type: "foreign key",
      name: "fk_followers_follower",
      references: {
        table: "users",
        field: "user_id",
      },
      onDelete: "CASCADE",
    });
    await queryInterface.addConstraint("followers", {
      fields: ["following_id"],
      type: "foreign key",
      name: "fk_followers_following",
      references: {
        table: "users",
        field: "user_id",
      },
      onDelete: "CASCADE",
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.removeConstraint("followers", "fk_followers_follower");
    await queryInterface.removeConstraint(
      "followers",
      "fk_followers_following"
    );
  },
};
