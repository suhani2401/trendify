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
  profile?: { media_url: string };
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
  is_liked_byUser: boolean;
  post_media: { media_url: string }[];
  user: {
    username: string;
    profile: { media_url: string };
  };
}

export interface LikeData {
  id: string;
  user_id: string;
  likeable_id: string;
  likeable_type: string;
}

export interface CreatePostDetails {
  caption?: string;
  post_at?: string;
  media?: FileList;
}

export interface CommentData {
  id?: string;
  parent_comment_id?: string;
  child_comments: CommentData[];
  post_id: string;
  user_id?: string;
  comment_text: string;
  created_at: string;
  user: {
    username: string;
    profile: { media_url: string };
  };
}

export interface CreateCommentDetails {
  comment_text: string;
  post_id?: string;
  parent_comment_id?: string;
}

export interface UsersSlice {
  loggedInUser: UserDetails;
}

export interface ResponseDetails {
  data: UserDetails | PostDetails[] | PostDetails | LikeData[] | LikeData | CommentData[] | CommentData;
  status: number;
  message: string;
}

export interface LoginResponseDetails {
  data: { user: UserDetails; token: string };
  status: number;
  message: string;
}
