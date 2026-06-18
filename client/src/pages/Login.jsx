import { useState, useContext } from "react";
import api from "../services/api";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import "../styles/auth.css";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const res = await api.post("/auth/login", {
        email,
        password,
      });

      login(res.data.token);
      navigate("/dashboard");
    } catch (err) {
      alert("Ошибка входа");
    }
  };

  return (
    <div className="auth-page">

      <div className="auth-card">
        <h1>Вход</h1>

        <input
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          placeholder="Пароль"
          type="password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button onClick={handleLogin}>
          Войти
        </button>

        <p className="auth-switch">
          Нет аккаунта?
        </p>

        <button
          className="secondary"
          onClick={() => navigate("/register")}
        >
          Регистрация
        </button>
      </div>

    </div>
  );
}