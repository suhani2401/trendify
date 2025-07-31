import type { PostDetails } from "@/interfaces";
import CreatePost from "./CreatePost";
import PostList from "./PostList";
import { useEffect, useState } from "react";
import { createPost, likePost, listPost, removeLike } from "@/api/feed.api";

const MiddleWindow = () => {
  const [posts, setPosts] = useState<PostDetails[]>([]);

  useEffect(() => {
    const fetchPosts = async () => {
      const listPosts = await listPost();
      setPosts(listPosts.data as PostDetails[]);
    };
    fetchPosts();
  }, []);

  const handleCreatePost = async (formData: FormData) => {
    const newPost = await createPost(formData);
    console.log(newPost);
    setPosts((prev) => [newPost.data as PostDetails, ...prev]);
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
      {/* <div>Stories</div> */}
      <PostList posts={posts} onLikeToggle={handleLike} />
      <CreatePost onCreate={handleCreatePost}/>
    </div>
  );
};

export default MiddleWindow;
