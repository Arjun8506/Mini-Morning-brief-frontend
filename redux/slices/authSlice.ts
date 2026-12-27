import { createSlice } from "@reduxjs/toolkit";
import { api, AUTH_KEY } from "../api/api";
import { CreateApiAsyncThunk } from "../CreateApiAsyncThunk/createApiAsyncThunk";


interface User {
  id: string;
  name: string;
  email: string;
}

interface AuthState {
  user: User | null;
  isLoading: Record<string, boolean>;
}

const initialState: AuthState = {
  user: null,
  isLoading: {},
};

export const signup = CreateApiAsyncThunk("auth/signup", (userData: object) =>
  api.post("/auth/signup", userData),
);
export const login = CreateApiAsyncThunk("auth/login", (userData: object) =>
  api.post("/auth/login", userData),
);

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    restoreUser: (state) => {
      const saved = localStorage.getItem(AUTH_KEY);
      state.user = saved ? JSON.parse(saved).user : null;
    },
    logout: (state) => {
      state.user = null;
      localStorage.removeItem(AUTH_KEY);
    },
  },
  extraReducers: (builder) => {
    for (const thunk of [signup, login]) {
      const name = thunk.typePrefix.split("/")[1];
      builder
        .addCase(thunk.pending, (state) => {
          state.isLoading[name] = true;
        })
        .addCase(thunk.fulfilled, (state, action) => {
          state.isLoading[name] = false;
          state.user = action.payload.data.user;
          localStorage.setItem(AUTH_KEY, JSON.stringify(action.payload.data));
        })
        .addCase(thunk.rejected, (state) => {
          state.isLoading[name] = false;
        });
    }
  },
});

export const { restoreUser, logout } = authSlice.actions;
export default authSlice.reducer;
