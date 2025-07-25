import type { UserDetails } from "../ducks/interface";
import {
 setLoggedInUser, clearLoggedInUser
} from "../ducks/userSlice";
import { store } from "../store";

export const dispatchCheckLoginDetails = (loginUser: UserDetails) => {
  store.dispatch(setLoggedInUser(loginUser));
};

export const dispatchLogout = () => {
  store.dispatch(clearLoggedInUser());
};
