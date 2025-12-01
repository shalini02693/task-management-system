'use client';
import { useState } from "react";
import api from "../../lib/api";
import { useRouter } from "next/navigation";

export default function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    try {
      await api.post("/auth/register", { email, password });
      router.push("/login");
    } catch {
      alert("Registration failed");
    }
  }

  return (
    <form onSubmit={submit} style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Register</h1>
      <input placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} /><br/>
      <input placeholder="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} /><br/>
      <button type="submit">Register</button>
    </form>
  );
}
