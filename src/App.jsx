import Login from "./Login";
import Register from "./Register";
import "./App.css";
function App() {
  return (
    <div className="auth-page">
      <h1>App Loaded</h1>
      <Login />
      <Register/>
    </div>
  );
}

export default App;