import ApiClient from "@/lib/axios/apiClient";
import {
  LoginPayloadType,
  LoginResponseType,
} from "../login/models/loginSchema";

const authApi = {
  async login(payload: LoginPayloadType): Promise<LoginResponseType> {
    const res = await ApiClient.post("/auth/login", payload);

    return res.data;
  },

  async refresh(): Promise<LoginResponseType> {
    try {
      const res = await ApiClient.post("/auth/refresh");
      return res.data;
    } catch (error) {
      throw error;
    }
  },

  async logout() {
    try {
      await ApiClient.post("/auth/logout");
    } catch (error) {
      throw error;
    }
  },

  async getUser() {
    try {
      const res = await ApiClient.get("/user");

      return res.data;
    } catch (error) {
      throw error;
    }
  },
};

export default authApi;
