export default function Login() {
  return (
    <main style={{ padding: "48px 0", minHeight: "400px", textAlign: "center" }}>
      <h1>Login</h1>
      <form style={{ display: "inline-block", marginTop: "28px" }}>
        <div>
          <input
            type="email"
            placeholder="Email"
            required
            style={{ padding: "10px", marginBottom: "16px", width: "220px" }}
          />
        </div>
        <div>
          <input
            type="password"
            placeholder="Password"
            required
            style={{ padding: "10px", marginBottom: "22px", width: "220px" }}
          />
        </div>
        <button type="submit" style={{ padding: "10px 32px", fontWeight: "bold" }}>
          Log In
        </button>
      </form>
    </main>
  );
}
