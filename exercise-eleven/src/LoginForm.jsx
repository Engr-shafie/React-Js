import { useState } from 'react';

const LoginForm = () => {
  // 1. State-yada lagu kaydinayo xogta iyo xaaladda gelitaanka
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // 2. Shaqada qabanaysa marka badhanka Login la gujiyo
  const handleLogin = (event) => {
    event.preventDefault(); // Waxay joojinaysaa in boggu iskiis u refresh gareeyo
    if (username && password) {
      setIsLoggedIn(true);
    }
  };

  // 3. Shaqada qabanaysa marka badhanka Logout la gujiyo
  const handleLogout = () => {
    setUsername('');
    setPassword('');
    setIsLoggedIn(false);
  };

  // 4. Conditional Rendering: Haddii qofku gudaha ku jiro (isLoggedIn === true)
  if (isLoggedIn) {
    return (
      <div>
        <h1>Welcome, {username}!</h1>
        <button onClick={handleLogout}>Logout</button>
      </div>
    );
  }

  // 5. Haddii uusan weli soo gelin, soo saar foomka Login-ka
  return (
    <form onSubmit={handleLogin}>
      <h2>Login</h2>
      <div>
        <label>
          Username:
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
        </label>
      </div>
      <div>
        <label>
          Password:
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </label>
      </div>
      <button type="submit">Login</button>
    </form>
  );
};

export default LoginForm;