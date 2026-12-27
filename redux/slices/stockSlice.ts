import { createSlice } from "@reduxjs/toolkit";
import { api } from "../api/api";
import { CreateApiAsyncThunk } from "../CreateApiAsyncThunk/createApiAsyncThunk";

export interface Stock {
  symbol: string;
  name: string;
  sector: string;
}

interface StockState {
  instruments: Stock[]; // every stock we have data for
  watchlist: Stock[]; // the ones this user follows
}

const initialState: StockState = { instruments: [], watchlist: [] };

export const getInstruments = CreateApiAsyncThunk("stocks/getInstruments", () =>
  api.get("/instruments"),
);
export const getWatchlist = CreateApiAsyncThunk("stocks/getWatchlist", () =>
  api.get("/watchlist"),
);
export const addToWatchlist = CreateApiAsyncThunk(
  "stocks/add",
  (symbol: string) => api.post("/watchlist", { symbol }),
);
export const removeFromWatchlist = CreateApiAsyncThunk(
  "stocks/remove",
  (symbol: string) => api.delete(`/watchlist/${symbol}`),
);

const stockSlice = createSlice({
  name: "stocks",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getInstruments.fulfilled, (state, action) => {
        state.instruments = action.payload.data;
      })
      .addCase(getWatchlist.fulfilled, (state, action) => {
        state.watchlist = action.payload.data;
      })
      .addCase(addToWatchlist.fulfilled, (state, action) => {
        state.watchlist.push(action.payload.data);
      })
      .addCase(removeFromWatchlist.fulfilled, (state, action) => {
        state.watchlist = state.watchlist.filter(
          (stock) => stock.symbol !== action.payload.data.symbol,
        );
      });
  },
});

export default stockSlice.reducer;
