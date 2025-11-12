import { UserType } from "@/types/user.type";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { LoginPayloadType, LoginResponseType } from "../models/loginSchema";
import authApi from "../../models/authApi";

interface LoginState {
  access_token: string | null;
  user: UserType | null;
  loading: boolean;
}
const initialState: LoginState = {
  access_token: null,
  user: null,
  loading: true,
};

const login = createAsyncThunk<LoginResponseType, LoginPayloadType>(
  "auth/login",
  async (payload, { rejectWithValue }) => {
    try {
      const res = await authApi.login(payload);

      return res;
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
      return rejectWithValue(error.response.data || "Failed to login");
    }
  },
);

const refreshToken = createAsyncThunk(
  "auth/refresh",
  async (_, { rejectWithValue }) => {
    try {
      const res = await authApi.refresh();

      return res;
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
      return rejectWithValue(error.response.data || "Failed to refresh token");
    }
  },
);

const authSlice = createSlice({
  name: "login",
  initialState,
  reducers: {
    logout: (state) => {
      state.access_token = null;
      state.user = null;
      state.loading = false;
    },
  },
  extraReducers(builder) {
    builder
      .addCase(login.pending, (state) => {
        state.loading = true;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.loading = false;
        state.access_token = action.payload.access_token;
        state.user = action.payload.user;
      })
      .addCase(login.rejected, (state) => {
        state.loading = false;
        state.access_token = null;
        state.user = null;
      })
      .addCase(refreshToken.fulfilled, (state, action) => {
        state.loading = false;
        state.access_token = action.payload.access_token;
        state.user = action.payload.user;
      })
      .addCase(refreshToken.rejected, (state) => {
        state.loading = false;
        state.access_token = null;
        state.user = null;
      });
  },
});

export const { logout } = authSlice.actions;
export { login, refreshToken };
export default authSlice.reducer;
