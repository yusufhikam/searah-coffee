import { UserType } from "@/types/user.type";
import z, { email } from "zod";

export const loginSchema = z.object({
  email: email().or(z.string().min(1, "Email is required")),
  password: z.string().min(1, "Password is required"),
});

export type LoginPayloadType = z.infer<typeof loginSchema>;

export type LoginResponseType = {
  success: boolean;
  access_token: string;
  token_type: string;
  expires_in: number;
  user: UserType;
};
