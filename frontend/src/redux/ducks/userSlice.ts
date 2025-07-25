import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  loggedInUser: null,
};

const userSlice = createSlice({
  name: "User",
  initialState,
  reducers: {
    setLoggedInUser: (state, action) => {
      state.loggedInUser = action.payload;
    },
    clearLoggedInUser: (state) => {
      state.loggedInUser = null;
    },
  },
});

export const { setLoggedInUser, clearLoggedInUser } = userSlice.actions;
export default userSlice.reducer;
