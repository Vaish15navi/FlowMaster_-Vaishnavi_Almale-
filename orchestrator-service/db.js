const { Pool } = require("pg");

const pool = new Pool({
  user: "flowmaster",
  host: "localhost",
  database: "flowmaster_db",
  password: "flowmaster",
  port: 5432
});

module.exports = pool;