import { createSlice } from "@reduxjs/toolkit";
import { api } from "../api/api";
import { CreateApiAsyncThunk } from "../CreateApiAsyncThunk/createApiAsyncThunk";
import type { Stock } from "./stockSlice";

export interface Flag {
  name: string;
  level: "critical" | "caution" | "info";
}

export interface StockBrief extends Stock {
  status: "ok" | "not_enough_history" | "no_data";
  close: number | null;
  dayChangePct: number | null;
  volumeRatio: number | null;
  high20: number | null;
  low20: number | null;
  flags: Flag[];
  sentence: string;
}

interface BriefState {
  date: string | null;
  briefs: StockBrief[];
  isLoading: boolean;
}

const initialState: BriefState = { date: null, briefs: [], isLoading: false };

// No date = the latest date in the data.
export const getBrief = CreateApiAsyncThunk("brief/get", (date?: string) =>
  api.get("/brief", { params: date ? { date } : {} }),
);

const briefSlice = createSlice({
  name: "brief",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getBrief.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getBrief.fulfilled, (state, action) => {
        state.isLoading = false;
        state.date = action.payload.data.date;
        state.briefs = action.payload.data.briefs;
      })
      .addCase(getBrief.rejected, (state) => {
        state.isLoading = false;
        state.briefs = [];
      });
  },
});

export default briefSlice.reducer;
