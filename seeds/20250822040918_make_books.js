/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.seed = async function (knex) {
  // Deletes ALL existing entries

  await knex("books").insert([
    { title: "The Shining", author_id: 1 },
    { title: "The Age of Insight", author_id: 2 },
    { title: "How to be John Johnson", author_id: 3 },
  ]);
};
