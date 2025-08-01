import type { CommentData, CreateCommentDetails } from "@/interfaces";
import { Heart, Reply } from "lucide-react";
import moment from "moment";
import { useState } from "react";
import CreateComment from "./CreateComment";

interface Props {
  comments: CommentData[];
  onCreate: (comment: CreateCommentDetails) => void;
  post_id: string;
  level: number;
}

const ListCommnets = (props: Props) => {
  const [reply, setReply] = useState<{ [key: string]: boolean }>({});

  const onReplyToggle = (comment_id: string) => {
    setReply((prev) => ({ ...prev, [comment_id]: !prev[comment_id] }));
  };

  return (
    <>
      {props.comments.map((c, idx) => (
        <div className={`ml-${props.level * 5}`} key={idx}>
          <div className="flex items-baseline gap-2">
            <img
              src={c.user.profile.media_url}
              alt="profile"
              className="size-8 rounded-full border-2 border-black/10"
            />
            <div className="flex flex-col items-start justify-center gap-1">
              <div className="w-fit bg-indigo-500/20 rounded-lg flex flex-col gap-4 items-start px-3 py-2">
                <div className="flex flex-col items-start">
                  <p className="text-sm">{c.user.username}</p>
                  <span className="text-xs text-black/50">
                    {moment(c.created_at).fromNow()}
                  </span>
                </div>
                <p>{c.comment_text}</p>
              </div>
              <div className="flex justify-center items-center gap-2">
                <Heart className="size-4 cursor-pointer" />
                <Reply
                  className="size-5 cursor-pointer"
                  onClick={() => onReplyToggle(c.id!)}
                />
              </div>
              {reply[c.id!] && (
                <CreateComment
                  onCreate={(data) => {
                    props.onCreate({ ...data, parent_comment_id: c.id });
                    setReply((prev) => ({ ...prev, [c.id!]: false }));
                  }}
                  post_id={props.post_id}
                />
              )}
            </div>
          </div>
          {c.child_comments && c.child_comments.length > 0 && (
            <div className="ml-5">
              <ListCommnets
                comments={c.child_comments}
                post_id={props.post_id}
                onCreate={props.onCreate}
                level={props.level + 1}
              />
            </div>
          )}
        </div>
      ))}
    </>
  );
};

export default ListCommnets;
