import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { API_URL, EVENT_LISTING } from "../../utils/apiUrls";
import { fetchEvents } from "./eventThunk";

const eventsSlice = createSlice({
    name: "events",
    initialState: {
        list: [],
        loading: false,
        error: null,
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchEvents.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchEvents.fulfilled, (state, action) => {
                state.loading = false;
                state.list = action.payload;
            })
            .addCase(fetchEvents.rejected, (state: any, action) => {
                state.loading = false;
                state.error = action.error.message;
            });
    },
});

export default eventsSlice.reducer;
