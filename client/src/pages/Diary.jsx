import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import "../styles/diary.css";

import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

export default function Diary() {
  const navigate = useNavigate();

  const [data, setData] = useState([]);

  const loadDiary = async () => {
    const res = await api.get("/food/diary");

    const sorted = [...res.data].sort(
      (a, b) => new Date(a.date) - new Date(b.date)
    );

    setData(sorted);
  };

  useEffect(() => {
    loadDiary();
  }, []);

  return (
    <div className="diary">

      <div className="diary-nav">
        <button onClick={() => navigate("/dashboard")}>
          ← Дашборд
        </button>
      </div>

      <div className="diary-card">
        <h1>История питания</h1>

        <div className="chart-wrapper">
          <ResponsiveContainer width="100%" height={350}>
            <LineChart data={data}>
              <CartesianGrid stroke="#2d2d2d" />

              <XAxis dataKey="date" />

              <YAxis />

              <Tooltip />

              <Line
                type="monotone"
                dataKey="calories"
                stroke="#22c55e"
                strokeWidth={3}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="diary-card">
        <h2>История по дням</h2>

        {data.map((day) => (
          <div
            className="history-item"
            key={day.date}
          >
            <div className="history-date">
              {day.date}
            </div>

            <div className="history-calories">
              {day.calories} ккал
            </div>

            <div className="history-macros">
              Б: {day.proteins}
              {" | "}
              Ж: {day.fats}
              {" | "}
              У: {day.carbs}
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}