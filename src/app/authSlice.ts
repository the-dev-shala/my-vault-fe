/* eslint-disable @typescript-eslint/no-explicit-any */
// redux/slices/authSlice.ts
import { createSlice } from "@reduxjs/toolkit";
import { AUTH_TOKEN_KEY } from "../constants";

interface AuthState {
  user: any | null;
  token: string | null;
}

const initialState: AuthState = {
  user: localStorage.getItem("user")
    ? JSON.parse(localStorage.getItem("user") || "{}")
    : null,
  token: localStorage.getItem(AUTH_TOKEN_KEY) || null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setCredentials: (state, action) => {
      console.log("Setting credentials with payload:", action.payload);
      state.user = action.payload.user;
      state.token = action.payload.token;

      localStorage.setItem("user", JSON.stringify(action.payload.user));
      localStorage.setItem(AUTH_TOKEN_KEY, action.payload.token);
    },
    logout: (state) => {
      state.user = null;
      state.token = null;

      localStorage.removeItem("user");
      localStorage.removeItem(AUTH_TOKEN_KEY);
    },
  },
});

export const { setCredentials, logout } = authSlice.actions;
export default authSlice.reducer;
