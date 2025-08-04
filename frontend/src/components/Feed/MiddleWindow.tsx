import type { FormatedStories, PostDetails } from "@/interfaces";
import CreatePost from "./CreatePost";
import PostList from "./PostList";
import { useEffect, useState } from "react";
import { createPost, likePost, listPost, removeLike } from "@/api/feed.api";
import ListStories from "../Story/ListStories";
import { toast } from "react-toastify";

const MiddleWindow = (props: { stories: FormatedStories[] }) => {
  const [posts, setPosts] = useState<PostDetails[]>([]);

  useEffect(() => {
    const fetchPosts = async () => {
      const listPosts = await listPost();
      setPosts(listPosts.data as PostDetails[]);
    };
    fetchPosts();
  }, []);

  const handleCreatePost = async (formData: FormData) => {
    const response = await createPost(formData);
    const newPost = response.data as PostDetails;
    // Check if it's a scheduled post
    if (newPost?.status === "scheduled") {
      toast.success(
        `Post scheduled for ${new Date(newPost.post_at!).toLocaleString()}`
      );
      return;
    }

    setPosts((prev) => [newPost, ...prev]);
    document
      .querySelector(".scroll-smooth")
      ?.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleLike = async (post_id: string, is_liked_byUser: boolean) => {
    if (!is_liked_byUser) await likePost(post_id);
    else await removeLike(post_id);

    setPosts((prevPosts) =>
      prevPosts.map((post) =>
        post.id === post_id
          ? { ...post, is_liked_byUser: !is_liked_byUser }
          : post
      )
    );
  };

  return (
    <div className="w-3/5 flex flex-col overflow-hidden">
      <div className="text-xl font-bold px-5 py-3">Feeds</div>
      <ListStories storyFeed={props.stories} />
      <PostList posts={posts} onLikeToggle={handleLike} />
      <CreatePost onCreate={handleCreatePost} />
    </div>
  );
};

export default MiddleWindow;
