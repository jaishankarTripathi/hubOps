const { pool } = require("../config/db");

async function getAllServices(tag) {
  let query = "SELECT * FROM services";
  const params = [];

  if (tag) {
    query += " WHERE LOWER(tag) = LOWER(?)";
    params.push(tag);
  }

  query += " ORDER BY id ASC";

  const [rows] = await pool.execute(query, params);
  return rows;
}

// Get single service by ID
async function getServiceById(id) {
  const [rows] = await pool.execute(
    "SELECT * FROM services WHERE id = ?",
    [id]
  );
  return rows[0] || null;
}

module.exports = { getAllServices, getServiceById };