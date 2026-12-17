import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import api, { clearToken, getErrorMessage, saveToken } from "../../lib/api";

export const loginUser = createAsyncThunk(
  "auth/login",
  async ({ email, password, remember }, { rejectWithValue }) => {
    try {
      const { data } = await api.post("/api/auth/login", { email, password });
      saveToken(data.token, remember);
      return data.user;
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  },
);

export const registerUser = createAsyncThunk(
  "auth/register",
  async ({ name, email, password }, { rejectWithValue }) => {
    try {
      const { data } = await api.post("/api/auth/register", {
        name,
        email,
        password,
      });
      saveToken(data.token, true);
      return data.user;
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  },
);

// Loads the logged-in user from a stored token (used after a page refresh)
export const fetchCurrentUser = createAsyncThunk(
  "auth/me",
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await api.get("/api/auth/me");
      return data.user;
    } catch (error) {
      if (error.response?.status === 401) clearToken();
      return rejectWithValue(getErrorMessage(error));
    }
  },
);

export const updateProfile = createAsyncThunk(
  "auth/updateProfile",
  async ({ name, location }, { rejectWithValue }) => {
    try {
      const { data } = await api.patch("/api/auth/me", { name, location });
      return data.user;
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  },
);

const initialProfileState = { status: "idle", error: null };

const auth = createSlice({
  name: "auth",
  // `profile` tracks saving profile edits separately, so a failed save never logs the user out
  initialState: {
    user: null,
    status: "idle",
    error: null,
    profile: initialProfileState,
  },
  reducers: {
    logout: (state) => {
      clearToken();
      state.user = null;
      state.status = "idle";
      state.error = null;
      state.profile = initialProfileState;
    },
    clearProfileStatus: (state) => {
      state.profile = initialProfileState;
    },
    clearAuthError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(updateProfile.pending, (state) => {
        state.profile = { status: "loading", error: null };
      })
      .addCase(updateProfile.fulfilled, (state, action) => {
        state.profile = { status: "succeeded", error: null };
        state.user = action.payload;
      })
      .addCase(updateProfile.rejected, (state, action) => {
        state.profile = { status: "failed", error: action.payload };
      });

    for (const thunk of [loginUser, registerUser, fetchCurrentUser]) {
      builder
        .addCase(thunk.pending, (state) => {
          state.status = "loading";
          state.error = null;
        })
        .addCase(thunk.fulfilled, (state, action) => {
          state.status = "succeeded";
          state.user = action.payload;
        })
        .addCase(thunk.rejected, (state, action) => {
          state.status = "failed";
          state.user = null;
          state.error =
            action.payload ?? "Something went wrong, please try again.";
        });
    }
  },
});

export const { logout, clearAuthError, clearProfileStatus } = auth.actions;
export default auth.reducer;
