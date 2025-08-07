export interface UserData {
  user_id?: string;
  username: string;
  fname: string;
  lname: string;
  email: string;
  phone_no: string;
  password: string;
  confirmPassword: string;
  role_id: string;
  settings?: { theme: string; private_account: boolean };
}

export interface PostData {
  user_id: string
  caption: string;
  repost_id?: string;
  post_at?: string | number | Date;
}

export interface LikeData {
  likeable_id: string;
  likeable_type: string;
}

export interface CommentData {
  parent_comment_id?: string;
  post_id: string;
  comment_text: string;
}

export interface MessagePayload {
  sender_id: string;
  room_id: string;
  message: string;
}