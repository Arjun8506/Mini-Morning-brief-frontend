import { createAsyncThunk } from "@reduxjs/toolkit";
import type { AxiosResponse } from "axios";

// Turns an axios call into a thunk. On failure the server's error body becomes the payload.
export const CreateApiAsyncThunk = <Arg = void>(
  type: string,
  apicall: (arg: Arg) => Promise<AxiosResponse>,
) =>
  createAsyncThunk(type, async (arg: Arg, { rejectWithValue }) => {
    try {
      const response = await apicall(arg);
      return response.data;
    } catch (error) {
      const failure = error as { response?: { data?: unknown }; message?: string };
      return rejectWithValue(
        failure.response?.data || failure.message || "Something went wrong",
      );
    }
  });
