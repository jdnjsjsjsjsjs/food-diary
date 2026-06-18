const db = require('../database/db');

const getProfile = (req, res) => {
  const userId = req.user.id;

  const sql = `SELECT * FROM users WHERE id = ?`;

  db.get(sql, [userId], (err, user) => {
    if (err) return res.status(500).json({ message: err.message });

    res.json(user);
  });
};

const updateProfile = (req, res) => {
  const userId = req.user.id;

  const { age, gender, height, weight, activity } = req.body;

  if (!age || !gender || !height || !weight || !activity) {
    return res.status(400).json({ message: 'Заполните все поля' });
  }

  let idealWeight;
  if (gender === 'male') {
    idealWeight = height - 100;
  } else {
    idealWeight = height - 110;
  }

  let bmr;

  if (gender === 'male') {
    bmr =
      10 * weight +
      6.25 * height -
      5 * age +
      5;
  } else {
    bmr =
      10 * weight +
      6.25 * height -
      5 * age -
      161;
  }

  const caloriesNorm = Math.round(bmr * activity);

  const sql = `
    UPDATE users
    SET age = ?,
        gender = ?,
        height = ?,
        weight = ?,
        activity = ?,
        ideal_weight = ?,
        calories_norm = ?
    WHERE id = ?
  `;

  db.run(
    sql,
    [age, gender, height, weight, activity, idealWeight, caloriesNorm, userId],
    function (err) {
      if (err) return res.status(500).json({ message: err.message });

      res.json({
        message: 'Профиль обновлён',
        idealWeight,
        caloriesNorm
      });
    }
  );
};

module.exports = {
  getProfile,
  updateProfile
};