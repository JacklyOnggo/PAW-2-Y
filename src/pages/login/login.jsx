import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useState } from "react";
import { promise } from "zod";
import loginSchema from "./schemas/login-schema";

const login = () => {
  const [isSubmit, setIsSubmit] = useState(false)
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data) => {
    setIsSubmit(true)

    

    await new promise(resolve => setTimeout(resolve, 5000))

    setIsSubmit(false)

    console.log(data);
  };

  return (
    <div className="flex w-full items-center justify-center">
      <div className="card card-border card-md min-w-md">
        <div className="card-body">
          <h2 className="card-title">Selamat Datang</h2>
          <p>Silahkan Login Akun Anda :</p>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            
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
                <p className="text-error text-sm mt-1">{errors.email.message}</p>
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
              { 
                isSubmit ? <span className="loading loading-spinner loading-xs"></span> : "MASUK"
              }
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

export default login;
