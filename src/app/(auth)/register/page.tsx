"use client";
import { RegisterAuthForm } from "@/components/forms/auth/RegisterAuthForm";
import { useRouter } from "next/navigation";
export default function RegisterPage() {
  const router = useRouter();

  async function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    const body = Object.fromEntries(new FormData(e.currentTarget));

    const res = await fetch("http://localhost:3000/api/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    if (res.ok) {
      router.push("/");
      router.refresh();
    } else {
      alert("Register failed");
    }
  }
  return (
    <RegisterAuthForm/>
  )
}
