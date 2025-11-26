import React from "react";
import { useForm } from "react-hook-form";
import { login as apiLogin } from "../../api/auth.api";
import { useAuth } from "../../hooks/useAuth";
import { useNavigate } from "react-router-dom";

type Form = { email: string; password: string };

export default function Login() {
  const { register, handleSubmit } = useForm<Form>();
  const auth = useAuth();
  const nav = useNavigate();

  const onSubmit = async (data: Form) => {
    try {
      const resp = await apiLogin(data);

      const { token, refresh, user } = resp.data.data;
      auth.login(token, refresh, user);

      // Redirect based on role
      switch (user.role.name) {
        case "ADMIN":
          nav("/admin/dashboard");
          break;
        case "SELLER":
          nav("/seller/create-product");
          break;
        default:
          nav("/");
      }
    } catch (err: any) {
      alert(err?.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="flex justify-center mt-10">
      <div className="p-6 shadow-lg bg-white rounded-lg w-80">
        <h2 className="text-2xl font-semibold text-center mb-4">Login</h2>

        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-3">
          <input
            {...register("email")}
            placeholder="Email"
            className="border p-2 rounded w-full"
          />
          <input
            {...register("password")}
            placeholder="Password"
            type="password"
            className="border p-2 rounded w-full"
          />

          <button className="bg-blue-600 text-white p-2 rounded w-full hover:bg-blue-700">
            Login
          </button>
        </form>
      </div>
    </div>
  );
}
