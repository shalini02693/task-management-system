import Link from "next/link";

export default function Home() {
  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Task Manager</h1>
      <p>
        Welcome! Navigate to <Link href="/login">Login</Link> or <Link href="/register">Register</Link> to get started.
      </p>
    </div>
  );
}
