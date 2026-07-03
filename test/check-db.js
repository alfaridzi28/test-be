const sqlite = require('sql.js');
const fs = require('fs');

async function check() {
  const filebuffer = fs.readFileSync('database.db');
  const initSqlJs = require('sql.js');
  const SQL = await initSqlJs();
  const db = new SQL.Database(filebuffer);
  
  const res = db.exec("SELECT * FROM members WHERE code = 'M002'");
  console.log('Raw SQLite output:', JSON.stringify(res, null, 2));

  // Let's test the JS logic
  const penaltyString = res[0].values[0][3]; // penaltyUntil column is 3rd index?
  // columns: id, code, name, penaltyUntil, createdAt (indices: 0, 1, 2, 3, 4)
  console.log('penaltyString:', penaltyString);
  const penaltyDate = new Date(penaltyString);
  console.log('penaltyDate:', penaltyDate);
  console.log('now:', new Date());
  console.log('now < penaltyDate:', new Date() < penaltyDate);
}

check();
