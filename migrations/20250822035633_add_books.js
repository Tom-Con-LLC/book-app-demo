exports.up = function (knex) {
  return knex.schema.createTable("books", (table) => {
    table.increments();
    table.string("title");
    table.integer("author_id").references("authors.id");
    table.timestamps(true, true);
  });
};

exports.down = function (knex) {
  return knex.schema.dropTable("books");
};
