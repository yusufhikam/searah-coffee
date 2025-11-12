"use client";

import { useAppDispatch } from "@/stores/storeHooks";
import { useForm } from "react-hook-form";
import { LoginPayloadType, loginSchema } from "../models/loginSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import handleLogin from "../controller/loginController";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { CircleCheck, CircleX, Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import ButtonRoller from "@/components/ButtonRoller";
import { cn } from "@/lib/utils";

export default function LoginForm() {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<LoginPayloadType>({
    resolver: zodResolver(loginSchema),
  });

  const handleOnSubmit = async (payload: LoginPayloadType) => {
    try {
      setIsLoading(true);
      const res = await handleLogin(dispatch, payload);
      const role = res.user.role;

      if (role === "admin") {
        toast.success(`Welcome Back ${res.user.name}`, {
          position: "top-center",
          icon: <CircleCheck className="text-green-500" />,
          duration: 2000,
          onAutoClose: () => {
            router.push("/admin/dashboard");
          },
          style: {
            background: "green/50",
            color: "green",
            gap: "2rem",
            fontSize: "1rem",
          },
          richColors: true,
        });
      } else {
        router.push("/");
      }
      reset();
    } catch (error) {
      toast.error((error as Error).message, {
        description: "Please try again",
        position: "top-center",
        duration: 2000,
        icon: <CircleX className="text-red-600" />,
        style: {
          background: "salmon/50",
          color: "red",
          gap: "2rem",
          fontSize: "1rem",
        },
        richColors: true,
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit(handleOnSubmit)}
      className="relative flex h-3/4 w-full flex-col items-center justify-start gap-10"
    >
      <section className="w-full space-y-8">
        <div className="relative w-full">
          <label htmlFor="email" className="block font-semibold">
            Email
          </label>
          <input
            {...register("email")}
            type="email"
            name="email"
            id="email"
            className="w-full rounded-md bg-white px-2 py-1 text-black"
          />

          {errors.email && (
            <p className="absolute -bottom-8 text-red-500">
              {errors.email.message}
            </p>
          )}
        </div>
        <div className="relative w-full">
          <label htmlFor="password" className="block font-semibold">
            Password
          </label>
          <input
            {...register("password")}
            type={showPassword ? "text" : "password"}
            name="password"
            id="password"
            className="w-full rounded-md bg-white px-2 py-1 text-black"
          />

          {errors.password && (
            <p className="absolute -bottom-8 text-red-500">
              {errors.password.message}
            </p>
          )}

          <Button
            className="absolute right-0 cursor-pointer hover:bg-transparent"
            size={"icon"}
            type="button"
            variant={"ghost"}
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? <EyeOff /> : <Eye />}
          </Button>
        </div>
      </section>

      {/* <Button
        // asChild
        type="submit"
        className="bg-searah-cream-500 mx-auto w-1/2 cursor-pointer rounded-sm py-2 text-white transition-colors duration-300 ease-linear hover:bg-black hover:font-bold"
      >
        SIGN IN
      </Button> */}

      <ButtonRoller
        title={isLoading ? "PLEASE WAIT..." : "SIGN IN"}
        variant={"ghost"}
        size={"lg"}
        className={cn(
          "mx-auto mt-5 w-11/12 cursor-pointer overflow-hidden rounded-md bg-white ring hover:scale-105 hover:bg-white hover:shadow-lg hover:shadow-black/30 hover:ring-white sm:w-1/2",
          isLoading &&
            "bg-searah-cream-500 pointer-events-none animate-pulse text-white",
        )}
        hiddenarrow={isLoading}
        type="submit"
      />
    </form>
  );
}
