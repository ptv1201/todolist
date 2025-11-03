// src/App.tsx
import { useState, useEffect } from "react";
import Tabs from "./components/tab";
import AuthContainer from "./components/AuthContainer";
import userService from "./services/userService";
import type User from "./types/user";

function App() {
  const [user, setUser] = useState<User|null>();

  // Kiểm tra user khi trang load
  useEffect(() => {
    async function checkUser() {
      const currentUser = await userService.getCurrentUser();
      setUser(currentUser);
    }
    checkUser();
  }, []);

  return (
    <div className="App">
      <header className="header">
        <h1>Quản lý cá nhân</h1>
      </header>

      {!user ? (
        <AuthContainer onLoginSuccess={(user) => setUser(user)} />
      ) : (
        <Tabs user={user} onLogout={() => setUser(null)} />
      )}
    </div>
  );
}

export default App;