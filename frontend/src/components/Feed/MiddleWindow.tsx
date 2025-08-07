import type { FormatedStories, PostDetails } from "@/interfaces";
import CreatePost from "@/components/Feed/CreatePost";
import PostList from "@/components/Feed/PostList";
import { useEffect, useState } from "react";
import { createPost, likePost, listPost, removeLike } from "@/api/feed.api";
import { toast } from "react-toastify";
import ListStories from "@/components/Story/ListStories";
import { PlusSquare } from "lucide-react";

const MiddleWindow = (props: { stories?: FormatedStories[] }) => {
  const [posts, setPosts] = useState<PostDetails[]>([]);
  const [createPostPopup, setCreatePostPopup] = useState(false);
  useEffect(() => {
    const fetchPosts = async () => {
      const listPosts = await listPost();
      setPosts(listPosts.data as PostDetails[]);
    };
    fetchPosts();
  }, []);

  const handleCreatePost = async (formData: FormData, isPopupOpen: boolean) => {
    const response = await createPost(formData);
    const newPost = response.data as PostDetails;
    // Check if it's a scheduled post
    if (newPost?.status === "scheduled" && newPost.post_at) {
      toast.success(
        `Post scheduled for ${new Date(newPost.post_at).toLocaleString()}`
      );
      return;
    }
    setPosts((prev) => [newPost, ...prev]);

    document
      .querySelector(".scroll-smooth")
      ?.scrollTo({ top: 0, behavior: "smooth" });
    
    setCreatePostPopup(isPopupOpen);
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
    <div className="w-3/5 flex flex-col overflow-hidden p-5">
      <div className="flex justify-between items-center text-xl font-bold">
        <span>Feeds</span>
        <PlusSquare
          className="cursor-pointer"
          onClick={() => setCreatePostPopup(!createPostPopup)}
        />
      </div>
      {!props.stories && <div>Loading stories...</div>}
      <ListStories storyFeed={props.stories!} />
      <PostList posts={posts} onLikeToggle={handleLike} />
      {createPostPopup && (
        <div className="fixed inset-0 backdrop-blur-xs z-50 flex items-center justify-center">
          <div className="relative">
            <div
              className="absolute top-1 right-3 text-3xl cursor-pointer font-bold text-black/30 z-10"
              onClick={() => setCreatePostPopup(false)}
            >
              &times;
            </div>
            <CreatePost onCreate={handleCreatePost} />
          </div>
        </div>
      )}
    </div>
  );
};

export default MiddleWindow;
