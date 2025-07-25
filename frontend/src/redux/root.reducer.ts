import persistReducer from "redux-persist/es/persistReducer";
import storage from "redux-persist/lib/storage";
import userReducers from "./ducks/userSlice";

const persistConfig = {
  key: "Task02_NewStructure",
  storage,
};

export const persistedReducer = persistReducer(persistConfig, userReducers);
