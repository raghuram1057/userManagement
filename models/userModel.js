const db = require("../database/userDatabase");
db.run("PRAGMA foreign_keys = ON");

// Create `user` table (basic user info)
/*db.run(`
  CREATE TABLE IF NOT EXISTS user (
    user_id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_name TEXT NOT NULL,
    phone_num TEXT,
    email TEXT UNIQUE
  )
`);*/

/*db.run(`DROP TABLE IF EXISTS user;`)*/
// Create `manager` table


/*db.run(`
  CREATE TABLE IF NOT EXISTS manager (
    manager_id INTEGER PRIMARY KEY AUTOINCREMENT,
    manager_name TEXT,
    is_active BOOLEAN
  )
`);

// Create `users` table (with manager reference)
db.run(`
  CREATE TABLE IF NOT EXISTS users (
    user_id INTEGER PRIMARY KEY AUTOINCREMENT,
    full_name TEXT NOT NULL,
    mob_num TEXT NOT NULL CHECK (length(mob_num) = 10),
    pan_num TEXT,
    manager_id INTEGER,
    FOREIGN KEY (manager_id) REFERENCES manager(manager_id)
  )
`);

// Insert sample manager
db.run(`INSERT INTO manager (manager_name, is_active) VALUES ('kiran', 1)`);

// Insert sample user
db.run(`
  INSERT INTO users (full_name, mob_num, pan_num, manager_id)
  VALUES ('raghu', '9867325454', 'AGB3849B5', 1)
`);*/

module.exports = db;