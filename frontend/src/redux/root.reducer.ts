import persistReducer from "redux-persist/es/persistReducer";
import storage from "redux-persist/lib/storage";
import userReducers from "@/redux/ducks/userSlice";

const persistConfig = {
  key: "Trendify",
  storage,
};

export const persistedReducer = persistReducer(persistConfig, userReducers);
