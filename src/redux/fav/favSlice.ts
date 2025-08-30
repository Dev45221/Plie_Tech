import { createSlice } from "@reduxjs/toolkit";

const favoritesSlice = createSlice({
  name: "favorites",
  initialState: {
    items: [],
  },
  reducers: {
    toggleFavorite: (state: any, action: any) => {
      const id = action.payload?.event_id;
      if (state.items.some((item: any) => item?.event_id === id)) {
        state.items = state.items.filter((item: any) => item?.event_id !== id);
      } else {
        state.items.push(action?.payload);
      }
    },
    clearFavorites: (state) => {
      state.items = [];
    },
  },
});

export const { toggleFavorite, clearFavorites } = favoritesSlice.actions;
export default favoritesSlice.reducer;
