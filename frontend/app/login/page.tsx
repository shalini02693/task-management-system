'use client';
import { useState, useContext } from "react";
import { AuthContext } from "../../context/AuthContext";
import api from "../../lib/api";
import { useRouter } from "next/navigation";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { setUser } = useContext(AuthContext);
  const router = useRouter();

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    try {
      const res = await api.post("/auth/login", { email, password });
      localStorage.setItem("accessToken", res.data.accessToken);
      localStorage.setItem("refreshToken", res.data.refreshToken);
      const me = await api.get("/auth/me");
      setUser(me.data.user);
      router.push("/tasks");
    } catch {
      alert("Login failed");
    }
  }

  return (
    <form onSubmit={submit} style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Login</h1>
      <input placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} /><br/>
      <input placeholder="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} /><br/>
      <button type="submit">Login</button>
    </form>
  );
}
