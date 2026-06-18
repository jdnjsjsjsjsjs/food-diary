import { useEffect, useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import { AuthContext } from "../context/AuthContext";
import "../styles/profile.css";

export default function Profile() {
  const navigate = useNavigate();
  const { logout } = useContext(AuthContext);

  const [form, setForm] = useState({
    age: "",
    gender: "male",
    height: "",
    weight: "",
    activity: 1.2,
  });

  const [profile, setProfile] = useState(null);

  const loadProfile = async () => {
    const res = await api.get("/user/profile");

    setForm({
      age: res.data.age || "",
      gender: res.data.gender || "male",
      height: res.data.height || "",
      weight: res.data.weight || "",
      activity: res.data.activity || 1.2,
    });

    setProfile(res.data);
  };

  useEffect(() => {
    loadProfile();
  }, []);

  const saveProfile = async () => {
    await api.put("/user/profile", form);

    await loadProfile();
  };

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div className="profile">

      <div className="profile-nav">
        <button onClick={() => navigate("/dashboard")}>
          ← Дашборд
        </button>

        <button className="logout" onClick={handleLogout}>
          Выйти
        </button>
      </div>

      <div className="profile-card">
        <h1>Профиль</h1>

        {profile && (
          <div className="profile-result">
            <div>
              <span>Идеальный вес</span>
              <b>{profile.ideal_weight} кг</b>
            </div>

            <div>
              <span>Норма калорий</span>
              <b>{profile.calories_norm} ккал</b>
            </div>
          </div>
        )}

        <div className="profile-form">
          <input
            placeholder="Возраст"
            value={form.age}
            onChange={(e) =>
              setForm({ ...form, age: e.target.value })
            }
          />

          <select
            value={form.gender}
            onChange={(e) =>
              setForm({ ...form, gender: e.target.value })
            }
          >
            <option value="male">Мужчина</option>
            <option value="female">Женщина</option>
          </select>

          <input
            placeholder="Рост"
            value={form.height}
            onChange={(e) =>
              setForm({ ...form, height: e.target.value })
            }
          />

          <input
            placeholder="Вес"
            value={form.weight}
            onChange={(e) =>
              setForm({ ...form, weight: e.target.value })
            }
          />

          <select
            value={form.activity}
            onChange={(e) =>
              setForm({
                ...form,
                activity: Number(e.target.value),
              })
            }
          >
            <option value={1.2}>Сидячий</option>
            <option value={1.375}>Лёгкий</option>
            <option value={1.55}>Средний</option>
            <option value={1.725}>Высокий</option>
          </select>

          <button onClick={saveProfile}>
            Сохранить
          </button>
        </div>
      </div>
    </div>
  );
}