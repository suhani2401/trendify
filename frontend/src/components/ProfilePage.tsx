import { ProfileDetails } from "@/api/profile.api";
import type { ProfileData, UsersSlice } from "@/interfaces";
import { Heart, MessageCircle } from "lucide-react";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";

const ProfilePage = () => {
  const [activeTab, setActiveTab] = useState("posts");
  const [profile, setProfile] = useState<ProfileData>();
  const loggedInUser = useSelector((state: UsersSlice) => state.loggedInUser);

  useEffect(() => {
    const fetchPosts = async () => {
      const profileData = await ProfileDetails();
      setProfile(profileData.data as ProfileData);
    };

    fetchPosts();
  }, []);

  return (
    <div className="w-3/5 mx-auto p-5 min-h-screen">
      <div className="flex items-center gap-6 mb-8">
        <div className="w-24 h-24 rounded-full border-4 border-white shadow-md overflow-hidden">
          <img
            src={loggedInUser.profile?.media_url}
            alt="Profile"
            className="w-full h-full object-cover"
          />
        </div>

        {/* User Info */}
        <div className="flex-1">
          <div className="flex items-center gap-4 mb-2">
            <h1 className="text-2xl font-bold text-gray-900">
              {loggedInUser.username}
            </h1>
          </div>
          <p className="text-gray-600 mb-3">
            {loggedInUser.fname} {loggedInUser.lname}
          </p>
          <div className="flex gap-4 text-sm">
            <span className="font-semibold">
              {profile?.followers_count} <span className="font-normal text-gray-500">Followers</span>
            </span>
            <span className="font-semibold">
              {profile?.followings_count} <span className="font-normal text-gray-500">Following</span>
            </span>
          </div>
        </div>
      </div>

      {/* Bio */}
      {loggedInUser.bio && (
        <div className="bg-white p-4 rounded-lg shadow-sm mb-6">
          <p className="text-gray-700">{loggedInUser.bio}</p>
        </div>
      )}

      {/* Tabs */}
      <div className="flex mb-6">
        <button
          onClick={() => setActiveTab("posts")}
          className={`px-4 py-2 font-medium ${
            activeTab === "posts"
              ? "text-blue-600/80 border-b-2 border-blue-600/60"
              : "text-gray-500"
          }`}
        >
          Posts
        </button>
        <button
          onClick={() => setActiveTab("media")}
          className={`px-4 py-2 font-medium ${
            activeTab === "media"
              ? "text-blue-600/80 border-b-2 border-blue-600/60"
              : "text-gray-500"
          }`}
        >
          Media
        </button>
      </div>

      {/* Posts Grid */}
      {activeTab === "posts" && (
        <div className="grid grid-cols-3 gap-1 overflow-auto h-90 hide-scrollbar">
          {profile?.posts.length === 0 && (
            <div className="text-black/70 text-xl px-5">No Post Yet!</div>
          )}
          {profile?.posts.map((post, idx) => (
            <div
              key={idx}
              className="relative group h-50 text-lg shadow-md rounded-lg bg-purple-950/10"
            >
              {post.post_media.length > 0 &&
                post.post_media.map((post_img, idx) => (
                  <img
                    key={idx}
                    src={post_img.media_url}
                    alt="Post"
                    className="w-full h-50 object-cover rounded-sm"
                  />
                ))}
              {post.post_media.length === 0 && (
                <div className="flex justify-center items-center h-full">
                  {post.caption}
                </div>
              )}
              <div className="absolute inset-0 bg-black/70 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition">
                <span className="text-white flex items-center gap-1">
                  <Heart
                    className={
                      post.is_liked_byUser
                        ? "fill-red-400 text-rose-400 inline"
                        : "inline"
                    }
                  />
                  {post.like_count}
                </span>
                <span className="text-white flex items-center gap-1">
                  <MessageCircle className="inline" /> {post.comment_count}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* media grid */}
      {activeTab === "media" && (
        <div className="grid grid-cols-3 gap-1 overflow-auto h-90 hide-scrollbar">
          {profile?.posts.filter((post) => post.post_media.length > 0).length ===
            0 && (
            <div className="text-black/70 text-xl px-5">No Media Yet!</div>
          )}
          {profile?.posts.map((post) => (
            <>
              {post.post_media.map((post_img, idx) => (
                <div
                  key={idx}
                  className="relative group h-50 text-lg shadow-md rounded-lg"
                >
                  <img
                    key={idx}
                    src={post_img.media_url}
                    alt="Post"
                    className="w-full h-50 object-cover rounded-sm"
                  />
                </div>
              ))}
            </>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProfilePage;
