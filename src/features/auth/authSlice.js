import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import * as authAPI from "./authAPI";

export const signUpUser = createAsyncThunk(
  "auth/signup",
  async ({ email, password }, thunkAPI) => {
    try {
      const user = await authAPI.signUp(email, password);
      return user;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message || "SignUp Failed...");
    }
  }
);

export const loginUser = createAsyncThunk(
  "auth/login",

  async ({ email, password }, thunkAPI) => {
    try {
      const user = await authAPI.login(email, password);
      return user;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message || "Login Failed...");
    }
  }
);

export const logoutUser = createAsyncThunk(
    "auth/logout",
    async(thunkAPI)=>{
        try {
            await authAPI.logout();
            
        } catch (error) {
            return thunkAPI.rejectWithValue(error.message || "logout")
        }
    }
);

const initialState = {
  user: null,
  loading: false,
  error: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setUser(state, action) {
      state.user = action.payload;
      state.loading = false;
      state.error = null;
    },
    setLoading(state, action) {
      state.loading = action.payload;
    },
    setError(state, action) {
      state.error = action.payload;
    },
    clearAuth(state) {
      state.error = null;
      state.user = null;
      state.loading = null;
    },
    clearError(state){
        state.error=null;
    },
  },

  extraReducers:(builder)=>{
    builder
    //signUp
    .addCase(signUpUser.pending,state=>{state.loading = true, state.error=null})
    .addCase(signUpUser.fulfilled,(state,action)=>{state.loading=false, state.user=action.payload})
    .addCase(signUpUser.rejected,(state,action)=>{state.loading=false, state.error=action.payload})

    //login
    .addCase(loginUser.pending,(state)=>{state.loading=true,state.error=null})
    .addCase(loginUser.fulfilled,(state,action)=>{state.loading=false,state.user=action.payload})
    .addCase(loginUser.rejected,(state,action)=>{state.loading=false,state.error=action.payload})

    //logout
    .addCase(logoutUser.pending,state=>{state.loading=true,state.error=null})
    .addCase(logoutUser.fulfilled,(state,action)=>{state.loading=false,state.user=action.user})
    .addCase(logoutUser.rejected,(state,action)=>{state.loading=false,state.user=action.payload})
  }
});
export const { setUser, clearError, setLoading } = authSlice.actions;
export default authSlice.reducer;
