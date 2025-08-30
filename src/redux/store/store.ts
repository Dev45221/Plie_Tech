import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../auth/authSlice";
import eventsReducer from "../event/eventSlice";
import favoritesReducer from "../fav/favSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    events: eventsReducer,
    favorites: favoritesReducer,
  },
});
