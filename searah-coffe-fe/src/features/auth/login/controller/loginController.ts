import { AppDispatch } from "@/stores/store";
import { LoginPayloadType } from "../models/loginSchema";
import { login } from "../slices/authSlice";

export default async function handleLogin(
  dispatch: AppDispatch,
  payload: LoginPayloadType,
) {
  try {
    const res = await dispatch(login(payload)).unwrap();

    return res;
  } catch (error) {
    throw error;
  }
}
