import { createSlice } from "@reduxjs/toolkit";
import { registerUser,loginUser } from "./authThunk";

const initialState = {
  token: localStorage.getItem("token") || null,
  user_id: localStorage.getItem("user_id") || null,
  loading: false,
  error: null,
  justLoggedIn: false,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(registerUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user_id = action.payload.user_id || null; // حسب الرد من الباك
        state.token = action.payload.token || null; // لو رجع token
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Something went wrong";
      })

      
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.token = action.payload.token || null;
        state.user_id = action.payload.user_id || null;
        state.justLoggedIn = true;
        localStorage.setItem("user_id", action.payload.user_id);
        localStorage.setItem("token", action.payload.token);
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Login failed";
      })
  },
  
});

export default authSlice.reducer;