"use client";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";

const toast = {
  add: ({
    description,
  }: {
    type?: "success" | "error";
    description: string;
  }) => {
    window.alert(description);
  },
};

type LoginFormData = {
  email: string;
  password: string;
};

export default function LoginAuthForm() {
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onHandleLogin = async (data: LoginFormData) => {
    const response = await fetch("/api/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    const result = await response.json();
    if (response?.ok && result?.refreshToken) {
      toast.add({
        type: "success",
        description: "You have logined Successfully!",
      });
      router.push("/"); // go to home page
      router.refresh();
    } else {
      toast.add({
        type: "error",
        description: "Incorrect password or email",
      });
    }
    return result;
  };

  return (
    <div className="mx-auto w-full max-w-sm rounded-xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 m-auto">
      <div className="mb-6 space-y-1.5">
        <h2 className="text-2xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
          Login Form
        </h2>
        <p className="text-sm text-zinc-500 dark:text-zinc-400">
          Enter your email below to login to your account
        </p>
      </div>

      <form className="space-y-4" onSubmit={handleSubmit(onHandleLogin)}>
        {/* Email */}
        <div className="space-y-2">
          <label
            htmlFor="email"
            className="text-sm font-medium leading-none text-zinc-950 peer-disabled:cursor-not-allowed peer-disabled:opacity-70 dark:text-zinc-50"
          >
            Email
          </label>
          <input
            id="email"
            type="email"
            placeholder="example@gmail.com"
            required
            className="flex h-9 w-full rounded-md border border-zinc-200 bg-transparent px-3 py-1 text-sm shadow-xs transition-colors placeholder:text-zinc-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-zinc-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-zinc-800 dark:placeholder:text-zinc-400 dark:focus-visible:ring-zinc-300"
            {...register("email", { required: "Email is required" })}
          />
          <p className="text-red-500">{errors.email?.message}</p>
        </div>

        {/* Password */}
        <div className="space-y-2">
          <label
            htmlFor="pwd"
            className="text-sm font-medium leading-none text-zinc-950 peer-disabled:cursor-not-allowed peer-disabled:opacity-70 dark:text-zinc-50"
          >
            Password
          </label>
          <input
            id="pwd"
            type="password"
            placeholder="••••••••••••"
            required
            className="flex h-9 w-full rounded-md border border-zinc-200 bg-transparent px-3 py-1 text-sm shadow-xs transition-colors placeholder:text-zinc-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-zinc-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-zinc-800 dark:placeholder:text-zinc-400 dark:focus-visible:ring-zinc-300"
            {...register("password", { required: "Password is required" })}
          />
          <p className="text-red-500">{errors.password?.message}</p>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="inline-flex h-9 w-full items-center justify-center rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-zinc-50 shadow transition-colors hover:bg-zinc-900/90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-zinc-950 disabled:pointer-events-none disabled:opacity-50 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-50/90 dark:focus-visible:ring-zinc-300"
        >
          Login
        </button>
      </form>
    </div>
  );
}
