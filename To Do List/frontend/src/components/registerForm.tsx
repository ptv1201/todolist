// src/components/registerForm.tsx
import React, { useState } from "react";
import userService from "../services/userService";
import "../css/App.css";

interface Props {
    onSwitch: () => void;
    onRegistered: () => void;
    setMessage: (msg: string) => void;
}

export default function RegisterForm({ onSwitch, onRegistered, setMessage }: Props) {
    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleRegister = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await userService.register({ username, email, password });
            onRegistered();
        } catch (err: any) {
            setMessage(err?.response?.data?.error || "Đăng ký thất bại");
        }
    };

    return (
        <form onSubmit={handleRegister} className="auth-form">
            <h3>Đăng ký</h3>
            <div className="auth-field">
                <label>Tên người dùng</label>
                <input
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    required
                />
            </div>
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
            </div >
            <button type="submit">
                Đăng ký
            </button>
            <button type="button" onClick={onSwitch}>
                Chuyển sang Đăng nhập
            </button>
        </form>
    );
}