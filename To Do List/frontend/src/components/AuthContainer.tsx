// src/components/AuthContainer.tsx
import { useState } from "react";
import LoginForm from "./loginForm";
import RegisterForm from "./registerForm";
import type User from "../types/user";
import "../css/App.css";

interface Props {
  onLoginSuccess: (user: User) => void;
}

export default function AuthContainer({ onLoginSuccess }: Props) {
  const [isLogin, setIsLogin] = useState(true);
  const [message, setMessage] = useState<string | null>(null);

  return (
    <div>
       {message && (
        <div className="message">
          {message}
        </div>
      )}
    <div className="auth-container">

      {isLogin ? (
        <LoginForm
          onLoginSuccess={onLoginSuccess}
          onSwitch={() => setIsLogin(false)}
          setMessage={setMessage}
        />
      ) : (
        <RegisterForm
          onSwitch={() => setIsLogin(true)}
          onRegistered={() => {
            setMessage("Đăng ký thành công! Vui lòng đăng nhập.");
            setIsLogin(true);
          }}
          setMessage={setMessage}
        />
      )}
    </div>
    </div>
  );
}