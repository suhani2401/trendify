import type { UserDetails } from "@/interfaces";
import {
 setLoggedInUser, clearLoggedInUser
} from "@/redux/ducks/userSlice";
import { store } from "@/redux/store";

export const dispatchAddLoginDetails = (loginUser: UserDetails) => {
  store.dispatch(setLoggedInUser(loginUser));
};

export const dispatchLogout = () => {
  store.dispatch(clearLoggedInUser());
};
