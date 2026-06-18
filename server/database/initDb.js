const db = require('./db');

db.serialize(() => {
  db.run(`
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            email TEXT UNIQUE NOT NULL,
            password TEXT NOT NULL,

            gender TEXT,
            age INTEGER,
            height INTEGER,
            weight INTEGER,
            activity REAL,

            ideal_weight REAL,
            calories_norm INTEGER
        )
    `);

  db.run(`
        CREATE TABLE IF NOT EXISTS food_entries (
            id INTEGER PRIMARY KEY AUTOINCREMENT,

            user_id INTEGER,

            product_name TEXT,
            grams REAL,

            calories_100 REAL,
            proteins_100 REAL,
            fats_100 REAL,
            carbs_100 REAL,

            calories REAL,
            proteins REAL,
            fats REAL,
            carbs REAL,

            created_at TEXT DEFAULT CURRENT_DATE,

            FOREIGN KEY(user_id)
            REFERENCES users(id)
            ON DELETE CASCADE
        )
    `);

  console.log('Database initialized');
});