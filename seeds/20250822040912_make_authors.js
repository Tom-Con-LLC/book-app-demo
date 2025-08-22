exports.seed = async function (knex) {
  // Deletes ALL existing entries
  await knex("books").del();
  await knex("authors").del();
  await knex("authors").insert([
    { name: "Stephen King" },
    { name: "Eric Kandel" },
    { name: "John Johnson" },
  ]);
};
