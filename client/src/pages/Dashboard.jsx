import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import "../styles/dashboard.css";

export default function Dashboard() {
  const navigate = useNavigate();

  const [foods, setFoods] = useState([]);
  const [totals, setTotals] = useState({});
  const [caloriesNorm, setCaloriesNorm] = useState(2000);

  const [form, setForm] = useState({
    product_name: "",
    grams: "",
    calories_100: "",
    proteins_100: "",
    fats_100: "",
    carbs_100: "",
  });

  const loadData = async () => {
    const res = await api.get("/food/today");
    setFoods(res.data.foods);
    setTotals(res.data.totals);
  };

  const loadProfile = async () => {
    const res = await api.get("/user/profile");
    setCaloriesNorm(res.data.calories_norm || 2000);
  };

  useEffect(() => {
    loadData();
    loadProfile();
  }, []);

  const addFood = async () => {
    await api.post("/food", form);

    setForm({
      product_name: "",
      grams: "",
      calories_100: "",
      proteins_100: "",
      fats_100: "",
      carbs_100: "",
    });

    loadData();
  };

  const percent = ((totals.calories || 0) / caloriesNorm) * 100;

  return (
    <div className="dashboard">
      <div className="dashboard-nav">
        <button onClick={() => navigate("/profile")}>
          Профиль
        </button>

        <button onClick={() => navigate("/diary")}>
          История
        </button>
      </div>

      <div className="dashboard-card">
        <h1>Дашборд</h1>

        <h3>
          Калории: {totals.calories || 0} / {caloriesNorm}
        </h3>

        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{
              width: `${Math.min(percent, 100)}%`,
            }}
          />
        </div>

        <p className="progress-text">
          {Math.round(percent)}%
        </p>
      </div>

      <div className="dashboard-card">
        <h3>Добавить еду</h3>

        <div className="food-form">

          <div className="food-row">
            <input
              placeholder="Название"
              value={form.product_name}
              onChange={(e) =>
                setForm({
                  ...form,
                  product_name: e.target.value,
                })
              }
            />

            <input
              placeholder="Граммы"
              value={form.grams}
              onChange={(e) =>
                setForm({
                  ...form,
                  grams: e.target.value,
                })
              }
            />

            <input
              placeholder="Ккал/100г"
              value={form.calories_100}
              onChange={(e) =>
                setForm({
                  ...form,
                  calories_100: e.target.value,
                })
              }
            />
          </div>

          <div className="food-row">
            <input
              placeholder="Белки"
              value={form.proteins_100}
              onChange={(e) =>
                setForm({
                  ...form,
                  proteins_100: e.target.value,
                })
              }
            />

            <input
              placeholder="Жиры"
              value={form.fats_100}
              onChange={(e) =>
                setForm({
                  ...form,
                  fats_100: e.target.value,
                })
              }
            />

            <input
              placeholder="Углеводы"
              value={form.carbs_100}
              onChange={(e) =>
                setForm({
                  ...form,
                  carbs_100: e.target.value,
                })
              }
            />
          </div>

          <button
            className="add-food-btn"
            onClick={addFood}
          >
            Добавить
          </button>

        </div>
      </div>
      
      <div className="dashboard-card">
        <h3>Сегодняшняя еда</h3>

        {foods.length === 0 ? (
          <p>Сегодня ещё нет записей.</p>
        ) : (
          foods.map((f) => (
            <div
              className="food-item"
              key={f.id}
            >
              <span>{f.product_name}</span>

              <span>
                {f.calories} ккал
              </span>
            </div>
          ))
        )}
      </div>

    </div>
  );
}