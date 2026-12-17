import { createAsyncThunk, createSlice, isAnyOf } from "@reduxjs/toolkit";
import api, { getErrorMessage } from "../../lib/api";
import { loginUser, logout, registerUser } from "./auth";

export const fetchScans = createAsyncThunk(
  "scans/fetchAll",
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await api.get("/api/scans", { params: { limit: 100 } });
      return data.scans;
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  },
);

export const fetchScanStats = createAsyncThunk(
  "scans/fetchStats",
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await api.get("/api/scans/stats");
      return data.stats;
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  },
);

export const createScan = createAsyncThunk(
  "scans/create",
  async ({ itemName, quantity }, { rejectWithValue }) => {
    try {
      const { data } = await api.post("/api/scans", { itemName, quantity });
      return data.scan;
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  },
);

export const deleteScan = createAsyncThunk(
  "scans/delete",
  async (id, { rejectWithValue }) => {
    try {
      await api.delete(`/api/scans/${id}`);
      return id;
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  },
);

// Tips are personalised from the user's scans, so they live in this slice
export const fetchTips = createAsyncThunk(
  "scans/fetchTips",
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await api.get("/api/tips");
      return data.tips;
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  },
);

const initialState = {
  tips: { items: [], status: "idle", error: null },
  list: {
    items: [],
    status: "idle",
    error: null,
    deletingId: null,
    deleteError: null,
  },
  stats: { data: null, status: "idle", error: null },
  create: { lastScan: null, status: "idle", error: null },
};

const scans = createSlice({
  name: "scans",
  initialState,
  reducers: {
    clearLastScan: (state) => {
      state.create = initialState.create;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchScans.pending, (state) => {
        state.list.status = "loading";
        state.list.error = null;
      })
      .addCase(fetchScans.fulfilled, (state, action) => {
        state.list.status = "succeeded";
        state.list.items = action.payload;
      })
      .addCase(fetchScans.rejected, (state, action) => {
        state.list.status = "failed";
        state.list.error = action.payload;
      })

      .addCase(deleteScan.pending, (state, action) => {
        state.list.deletingId = action.meta.arg;
        state.list.deleteError = null;
      })
      .addCase(deleteScan.fulfilled, (state, action) => {
        const id = action.payload;
        state.list.deletingId = null;
        state.list.items = state.list.items.filter((scan) => scan.id !== id);
        if (state.create.lastScan?.id === id) state.create.lastScan = null;
      })
      .addCase(deleteScan.rejected, (state, action) => {
        state.list.deletingId = null;
        state.list.deleteError = action.payload;
      })

      .addCase(fetchTips.pending, (state) => {
        state.tips.status = "loading";
        state.tips.error = null;
      })
      .addCase(fetchTips.fulfilled, (state, action) => {
        state.tips.status = "succeeded";
        state.tips.items = action.payload;
      })
      .addCase(fetchTips.rejected, (state, action) => {
        state.tips.status = "failed";
        state.tips.error = action.payload;
      })

      .addCase(fetchScanStats.pending, (state) => {
        state.stats.status = "loading";
        state.stats.error = null;
      })
      .addCase(fetchScanStats.fulfilled, (state, action) => {
        state.stats.status = "succeeded";
        state.stats.data = action.payload;
      })
      .addCase(fetchScanStats.rejected, (state, action) => {
        state.stats.status = "failed";
        state.stats.error = action.payload;
      })

      .addCase(createScan.pending, (state) => {
        state.create.status = "loading";
        state.create.error = null;
      })
      .addCase(createScan.fulfilled, (state, action) => {
        state.create.status = "succeeded";
        state.create.lastScan = action.payload;
        state.list.items.unshift(action.payload);
      })
      .addCase(createScan.rejected, (state, action) => {
        state.create.status = "failed";
        state.create.error = action.payload;
      })

      // Never show one user's scans to the next user on the same browser
      .addMatcher(
        isAnyOf(logout, loginUser.fulfilled, registerUser.fulfilled),
        () => initialState,
      );
  },
});

export const { clearLastScan } = scans.actions;
export default scans.reducer;
