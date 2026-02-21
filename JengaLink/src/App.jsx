
import { useState } from "react";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";

function App() {
  const [user, setUser] = useState(null);

  const fakeLogin = (email, password) => {
    // Fake validation
    if (email && password) {
      setUser({ email });
    }
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <div>
      {user ? (
        <Dashboard user={user} logout={logout} />
      ) : (
        <Login onLogin={fakeLogin} />
      )}
    </div>
  );
}

export default App;
