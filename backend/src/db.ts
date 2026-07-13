import mysql from "mysql2/promise";

const pool = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "Protect@1410",
  database: "login_app",
});

export default pool;