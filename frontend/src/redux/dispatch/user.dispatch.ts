import type { UserDetails } from "../../interfaces";
import {
 setLoggedInUser, clearLoggedInUser
} from "../ducks/userSlice";
import { store } from "../store";

export const dispatchAddLoginDetails = (loginUser: UserDetails) => {
  store.dispatch(setLoggedInUser(loginUser));
};

export const dispatchLogout = () => {
  store.dispatch(clearLoggedInUser());
};
