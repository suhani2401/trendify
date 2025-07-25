export interface UserDetails {
  user_id?: string;
  username: string;
  fname?: string;
  lname?: string;
  email: string;
  phone_no: string;
  password: string;
  confirmPassword?: string;
  bio?: string;
  role_id: string;
  timezone?: string;
}

export interface LoginDetails {
  username: string;
  password: string;
}

export interface Users {
  loggedInUser: UserDetails;
}
