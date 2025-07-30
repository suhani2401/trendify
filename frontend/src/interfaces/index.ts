export interface LoginDetails {
  username: string;
  password: string;
  timezone?: string;
}

export interface UserDetails {
  user_id?: string;
  username: string;
  fname?: string;
  lname?: string;
  email: string;
  phone_no: string;
  profile?: string;
  password: string;
  confirmPassword: string;
  bio?: string;
  role_id?: string;
  timezone?: string;
}

export interface PostDetails {
  id: string;
  repost_id: string;
  user_id: string;
  created_at: string;
  caption: string;
  post_media: { media_url: string }[];
  user: {
    username: string;
    fname: string;
    lname: string;
    profile: { media_url: string };
  };
}

export interface CreatePostDetails {
  caption: string;
  post_at: string;
  post: File;
}

export interface UsersSlice {
  loggedInUser: UserDetails;
}

export interface ResponseDetails {
  data: UserDetails | PostDetails[];
  status: number;
  message: string;
}

export interface LoginResponseDetails {
  data: { user: UserDetails, token: string };
  status: number;
  message: string;
}

