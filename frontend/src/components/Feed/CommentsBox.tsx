import type { CommentData, CreateCommentDetails } from "@/interfaces";
import ListCommnets from "./ListComment";
import { addComment, listComments } from "@/api/feed.api";
import { useEffect, useState } from "react";
import CreateComment from "./CreateComment";

interface Props {
  post_id: string;
}

const CommentBox = (props: Props) => {
  const [comments, setComments] = useState<CommentData[]>([]);

  function buildCommentTree(comments: CommentData[]): CommentData[] {
    const sortedComments: { [id: string]: CommentData } = {};

    comments.forEach((comment) => {
      comment.child_comments = [];
      sortedComments[comment.id!] = comment;
    });

    const FinalCommentTree: CommentData[] = [];

    comments.forEach((comment) => {
      if (comment.parent_comment_id) {
        const parent = sortedComments[comment.parent_comment_id];
        if (parent) {
          parent.child_comments.push(comment);
        }
      } else {
        FinalCommentTree.push(comment); // Root-level comment
      }
    });

    return FinalCommentTree;
  }

  useEffect(() => {
    const fetchAllComments = async () => {
      const result = await listComments(props.post_id);
      setComments(() => buildCommentTree(result.data as CommentData[]));
    };
    fetchAllComments();
  }, [props.post_id]);

  const onsubmit = async (value: CreateCommentDetails, reset?: () => void) => {
    await addComment({
      comment_text: value.comment_text,
      post_id: props.post_id,
      parent_comment_id: value.parent_comment_id,
    });
    const result = await listComments(props.post_id);
    setComments(() => buildCommentTree(result.data as CommentData[]));
     if(reset) reset();
  };
  return (
    <div className="bg-gray-200 flex flex-col gap-5 shadow-xl rounded-xl p-5">
      <div>
        <p>Comments</p>
        <CreateComment onCreate={onsubmit} post_id={props.post_id} />
      </div>
      <div className="flex flex-col h-80 overflow-auto hide-scrollbar">
        <ListCommnets
          comments={comments}
          onCreate={onsubmit}
          post_id={props.post_id}
          level={0}
        />
      </div>
    </div>
  );
};

export default CommentBox;
