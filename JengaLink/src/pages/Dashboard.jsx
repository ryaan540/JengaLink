
export default function Dashboard({ user, logout }) {
  return (
    <div>
      <h1>Dashboard</h1>
      <p>Welcome, {user.email}</p>
      <button onClick={logout}>Logout</button>
    </div>
  );
}
