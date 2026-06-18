const db = require('../database/db');

const addFood = (req, res) => {
  const userId = req.user.id;
  const {
    product_name,
    grams,
    calories_100,
    proteins_100,
    fats_100,
    carbs_100,
  } = req.body;
  if (
    product_name == null ||
    grams == null ||
    calories_100 == null ||
    proteins_100 == null ||
    fats_100 == null ||
    carbs_100 == null
  ) {
    return res.status(400).json({ message: 'Заполните все поля' });
  }

  const calories = (calories_100 * grams) / 100;
  const proteins = (proteins_100 * grams) / 100;
  const fats = (fats_100 * grams) / 100;
  const carbs = (carbs_100 * grams) / 100;

  const sql = `
    INSERT INTO food_entries (
      user_id,
      product_name,
      grams,
      calories_100,
      proteins_100,
      fats_100,
      carbs_100,
      calories,
      proteins,
      fats,
      carbs
    )
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;

  db.run(
    sql,
    [
      userId,
      product_name,
      grams,
      calories_100,
      proteins_100,
      fats_100,
      carbs_100,
      calories,
      proteins,
      fats,
      carbs,
    ],
    function (err) {
      if (err) return res.status(500).json({ message: err.message });

      res.json({
        message: 'Еда добавлена',
        foodId: this.lastID,
      });
    }
  );
};

const getTodayFood = (req, res) => {
  const userId = req.user.id;

  const sql = `
    SELECT * FROM food_entries
    WHERE user_id = ?
    AND created_at = date('now')
    ORDER BY id DESC
  `;

  db.all(sql, [userId], (err, rows) => {
    if (err) return res.status(500).json({ message: err.message });

    const totals = rows.reduce(
      (acc, item) => {
        acc.calories += item.calories;
        acc.proteins += item.proteins;
        acc.fats += item.fats;
        acc.carbs += item.carbs;
        return acc;
      },
      { calories: 0, proteins: 0, fats: 0, carbs: 0 }
    );

    res.json({
      foods: rows,
      totals,
    });
  });
};

const getByDate = (req, res) => {
  const userId = req.user.id;
  const { date } = req.params;

  const sql = `
    SELECT * FROM food_entries
    WHERE user_id = ? AND created_at = ?
  `;

  db.all(sql, [userId, date], (err, rows) => {
    if (err) return res.status(500).json({ message: err.message });

    const totals = rows.reduce(
      (acc, item) => {
        acc.calories += item.calories;
        acc.proteins += item.proteins;
        acc.fats += item.fats;
        acc.carbs += item.carbs;
        return acc;
      },
      { calories: 0, proteins: 0, fats: 0, carbs: 0 }
    );

    res.json({
      foods: rows,
      totals,
    });
  });
};

const getDiary = (req, res) => {
  const userId = req.user.id;

  const sql = `
    SELECT 
      created_at as date,
      SUM(calories) as calories,
      SUM(proteins) as proteins,
      SUM(fats) as fats,
      SUM(carbs) as carbs
    FROM food_entries
    WHERE user_id = ?
    GROUP BY created_at
    ORDER BY created_at DESC
  `;

  db.all(sql, [userId], (err, rows) => {
    if (err) return res.status(500).json({ message: err.message });

    res.json(rows);
  });
};

module.exports = {
  addFood,
  getTodayFood,
  getByDate,
  getDiary,
};