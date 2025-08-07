import type { PostDetails } from "@/interfaces";
import { EllipsisVertical, Heart, MessageSquareText } from "lucide-react";
import moment from "moment";
import { useState } from "react";
import CommentBox from "./CommentsBox";

interface Props {
  posts: PostDetails[];
  onLikeToggle: (post_id: string, is_liked_byUser: boolean) => void;
}

const PostList = ({ posts, onLikeToggle }: Props) => {
  const [isComentOpen, setIsCommentOpen] = useState(false);
  const [post_id, setPost_id] = useState("");
  const togglePopup = () => {
    setIsCommentOpen(!isComentOpen);
  };
  return (
    <>
      <div className="flex-1 overflow-auto scroll-smooth hide-scrollbar flex flex-col gap-4">
        {(!posts || posts.length === 0) && (
          <p className="text-center text-black/60 mt-2">No Posts Yet!</p>
        )}
        {posts.map((p, idx) => {
          const media = Array.isArray(p.post_media) ? p.post_media : [];
          return (
            <div
              key={idx}
              className={
                (media.length === 0
                  ? "bg-purple-950/10 border border-pink-200/10"
                  : "bg-blue-600/10 border border-blue-200/10") +
                " flex flex-col justify-center items-center rounded-xl w-full shadow-lg"
              }
            >
              {/* Profile */}
              <div className="flex justify-between items-center p-5 w-full">
                <div className="flex justify-center items-center gap-3">
                  <img
                    src={p.user.profile.media_url}
                    alt="profile"
                    className="size-10 rounded-full border-2 border-black/15"
                  />
                  <div className="flex flex-col">
                    <p>
                      {p.user.username}
                    </p>
                    <p className="text-black/60 text-xs">
                      {moment(p.created_at).fromNow()}
                    </p>
                  </div>
                </div>
                <div className="cursor-pointer">
                  <EllipsisVertical className="size-5" />
                </div>
              </div>

              {/* Post */}
              <div className="w-full p-5">
                <div className="text-start">{p.caption}</div>
                <div
                  className={p.post_media.length > 1 ? "grid grid-cols-3" : ""}
                >
                  {media.length !== 0 &&
                    p.post_media.map((img, idx) => (
                      <img
                        src={img.media_url}
                        key={idx}
                        className="mt-3 rounded-2xl w-full"
                      />
                    ))}
                </div>
              </div>

              {/* likes and comments */}
              <div className="flex justify-start items-center gap-7 text-black/60 p-5 w-full">
                <p
                  className={
                    p.is_liked_byUser
                      ? "text-red-400 flex gap-2 items-center cursor-pointer"
                      : "flex gap-2 items-center cursor-pointer"
                  }
                  onClick={() => onLikeToggle(p.id, p.is_liked_byUser!)}
                >
                  <Heart
                    className={
                      p.is_liked_byUser
                        ? "fill-red-400 stroke-3 size-4"
                        : "stroke-3 size-4"
                    }
                  />
                  Like
                </p>
                <p
                  className="flex gap-2 items-center cursor-pointer"
                  onClick={() => {
                    togglePopup();
                    setPost_id(p.id);
                  }}
                >
                  <MessageSquareText className="size-4" />
                  Comment
                </p>
              </div>
            </div>
          );
        })}
      </div>
      {isComentOpen && (
        <div className="fixed inset-0 backdrop-blur-xs z-50 flex items-center justify-center">
          <div className="relative">
            <div
              className="absolute top-1 right-3 text-3xl cursor-pointer font-bold text-black/30 z-10"
              onClick={togglePopup}
            >
              &times;
            </div>
            <CommentBox post_id={post_id} />
          </div>
        </div>
      )}
    </>
  );
};

export default PostList;
