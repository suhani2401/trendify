import { listPost } from "@/api/feed.api";
import type { PostDetails } from "@/interfaces";
import { EllipsisVertical } from "lucide-react";
import { useEffect, useState } from "react";
import moment from "moment";

const PostList = () => {
  const [posts, setPosts] = useState<PostDetails[]>([]);

  useEffect(() => {
    const fetchPosts = async () => {
      const listPosts = await listPost();
      setPosts(listPosts.data as PostDetails[]);
    };
    fetchPosts();
  }, []);
  return (
    <>
      <div className="flex-1 overflow-auto scroll-smooth hide-scrollbar flex flex-col gap-4 p-4">
        {(!posts || posts.length === 0) && (
          <p className="text-center text-black/60 mt-2">No Posts Yet!</p>
        )}
        {posts.map((p, idx) => (
          <div
            key={idx}
            className={
              (p.post_media.length === 0
                ? "bg-amber-600/10 border border-amber-200/10"
                : "bg-blue-600/15 border border-blue-200/10") +
              " flex flex-col justify-center items-center rounded-xl w-full"
            }
          >
            <>{p.post_media.length !== 0 && console.log(p)}</>
            {/* Profile */}
            <div className="flex justify-between items-center p-5 w-full text-sm">
              <div className="flex justify-center items-center gap-3">
                <img
                  src={
                    p.user.profile
                      ? p.user.profile.media_url
                      : "https://res.cloudinary.com/dafro9byb/image/upload/v1753800126/default_aclgor.jpg"
                  }
                  alt="profile"
                  className="size-10 rounded-full border-2 border-black/15"
                />
                <div className="flex flex-col">
                  <p>
                    {p.user.fname} {p.user.lname}
                  </p>
                  <p className="text-black/60 text-xs">
                    {moment(p.created_at).fromNow()}
                  </p>
                </div>
              </div>
              <div className="">
                <EllipsisVertical className="size-5" />
              </div>
            </div>

            {/* Post */}
            <div className="w-full p-5">
              <div className="text-start">{p.caption}</div>
              {p.post_media.length !== 0 &&
                p.post_media.map((img, idx) => (
                  <img src={img.media_url} key={idx} />
                ))}
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default PostList;
