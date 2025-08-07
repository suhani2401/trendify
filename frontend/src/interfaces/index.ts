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
  post_at?: Date;
  status?: string;
  is_liked_byUser?: boolean;
  like_count: string;
  comment_count: string;
  post_media: { media_url: string }[];
  user: {
    username: string;
    profile: { media_url: string };
  };
}

export interface ProfileData {
  posts: PostDetails[];
  followers_count: number;
  followings_count: number;
}

export interface StoryDetails {
  id: string;
  user_id: string;
  created_at: string;
  story_at?: Date;
  status: string;
  story_media: { media_url: string; media_type: string };
  user: {
    username: string;
    profile: { media_url: string };
  };
}

export interface FormatedStories {
  user: {
    user_id: string;
    username: string;
    profile: { media_url: string };
  };
  stories: {
    id: string;
    media_url: string;
    media_type: string;
    created_at: string;
  }[];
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
  post?: FileList;
}

export interface CreateStoryDetails {
  story_at: string;
  story: FileList;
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

export interface SuggestionList {
  user_id: string;
  fname: string;
  lname: string;
  username: string;
  profile: { media_url: string };
}

export interface Follower {
  follower?: {
    username: string;
    profile: { media_url: string };
  };
  following?: {
    username: string;
    profile: { media_url: string };
  };
  follower_id: string;
  following_id: string;
}

export interface UsersSlice {
  loggedInUser: UserDetails;
}

export interface ResponseDetails {
  data:
    | UserDetails
    | PostDetails[]
    | PostDetails
    | LikeData[]
    | LikeData
    | CommentData[]
    | CommentData
    | FormatedStories[]
    | StoryDetails
    | SuggestionList[]
    | { follower_id: string; following_id: string }
    | Follower[]
    | ProfileData;
  status: number;
  message: string;
}

export interface LoginResponseDetails {
  data: { user: UserDetails; token: string };
  status: number;
  message: string;
}
