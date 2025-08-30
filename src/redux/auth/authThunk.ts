import { createAsyncThunk } from "@reduxjs/toolkit";
import { API_URL, LOGIN } from "../../utils/apiUrls";

export const loginUser = createAsyncThunk(
  "auth/loginUser",
  async ({ email, password }: { email: string, password: string }, { rejectWithValue }) => {
    try {
      const res = await fetch(API_URL + LOGIN, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      if (!res.ok) {
        throw new Error("Invalid credentials");
      }

      const data = await res.json();
      return data?.data;
    } catch (err: any) {
      return rejectWithValue(err.message);
    }
  }
);