import { createAsyncThunk } from "@reduxjs/toolkit";
import { API_URL, EVENT_LISTING } from "../../utils/apiUrls";

export const fetchEvents = createAsyncThunk(
    "events/fetchEvents",
    async (token, { rejectWithValue }) => {
        try {
            const res = await fetch(API_URL + EVENT_LISTING, {
                method: "POST",
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });

            if (!res.ok) {
                throw new Error("Failed to fetch events");
            }
            const result = await res.json();
            return result?.data?.events;
        } catch (err: any) {
            return rejectWithValue(err.message);
        }
    }
);