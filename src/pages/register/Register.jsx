import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import registerSchema from "./schemas/register-schema";
import { useState } from "react";
import { promise } from "zod";
import http from "../../utils/http";

const Register = () => {
  const [isSubmit, setIsSubmit] = useState(false);
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = async (data) => {
    setIsSubmit(true);

    setIsSubmit(false);

    console.log(data);

    try {
      const response = await http.post("/register", data);
      console.log(response.data);
    } catch (error) {
      console.error(error);

      const apiErrors = error.response?.data?.errors

      if (apiErrors) {
        for (const field in apiErrors) {
          setError(field, {
            message: apiErrors[field] 
          });
        }

        return;
      }
    } finally {
      setIsSubmit(false);
    }
  };

  return (
    <div className="flex w-full items-center justify-center">
      <div className="card card-border card-md min-w-md">
        <div className="card-body">
          <h2 className="card-title">Selamat Datang</h2>
          <p>Silahkan lengkapi form di bawah ini:</p>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            {/* Full Name */}
            <div>
              <label className="floating-label flex flex-col">
                <span>Full Name</span>
                <input
                  type="text"
                  placeholder="Masukkan nama kamu"
                  className="input input-md"
                  {...register("name")}
                />
              </label>
              {errors.name && (
                <p className="text-error text-sm mt-1">{errors.name.message}</p>
              )}
            </div>

            {/* Email */}
            <div>
              <label className="floating-label flex flex-col">
                <span>Email</span>
                <input
                  type="email"
                  placeholder="Masukkan email kamu"
                  className="input input-md"
                  {...register("email")}
                />
              </label>
              {errors.email && (
                <p className="text-error text-sm mt-1">
                  {errors.email.message}
                </p>
              )}
            </div>

            {/* Password */}
            <div>
              <label className="floating-label flex flex-col">
                <span>Password</span>
                <input
                  type="password"
                  placeholder="Masukkan password kamu"
                  className="input input-md"
                  {...register("password")}
                />
              </label>
              {errors.password && (
                <p className="text-error text-sm mt-1">
                  {errors.password.message}
                </p>
              )}
            </div>

            <button
              type="submit"
              className="btn btn-primary w-full"
              disabled={isSubmit}
            >
              {isSubmit ? (
                <span className="loading loading-spinner loading-xs"></span>
              ) : (
                "Buat Akun"
              )}
            </button>
            <button type="submit" className="btn btn-outline">
              reset
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Register;
