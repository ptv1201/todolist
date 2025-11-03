// src/components/loginForm.tsx
import React, { useState } from "react";
import userService from "../services/userService";
import "../css/App.css";

interface Props {
  onLoginSuccess: (user: any) => void;
  onSwitch: () => void;
  setMessage: (msg: string) => void;
}

export default function LoginForm({ onLoginSuccess, onSwitch, setMessage }: Props) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const data = await userService.login({ email, password });
      onLoginSuccess(data.user);
      setMessage("Đăng nhập thành công!");
    } catch (err: any) {
      setMessage(err?.response?.data?.error || "Đăng nhập thất bại");
    }
  };

  return (
    <form onSubmit={handleLogin} className="auth-form">
      <h3>Đăng nhập</h3>
      <div className="auth-field">
        <label>Email</label>
        <input
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          type="email"
          required
        />
      </div>
      <div className="auth-field">
        <label>Mật khẩu</label>
        <input
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          type="password"
          required
        />
      </div>
      <button type="submit">
        Đăng nhập
      </button>
      <button type="button" onClick={onSwitch}>
        Chuyển sang Đăng ký
      </button>
    </form>
  );
}