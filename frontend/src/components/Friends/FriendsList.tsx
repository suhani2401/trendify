import { useEffect, useState } from "react";
import FriendsCard from "./FriendsCard";
import { getFollowers, getFollowings } from "@/api/friends.api";
import type { Follower } from "@/interfaces";
import InputBox from "@/common/InputBox";

const FriendsList = () => {
  const [followers, setFollowers] = useState<Follower[]>([]);
  const [followings, setFollowings] = useState<Follower[]>([]);

  useEffect(() => {
    const fetchFollowers = async () => {
      const followers = await getFollowers();
      setFollowers(followers.data as Follower[]);
    };
    fetchFollowers();
  }, []);

  useEffect(() => {
    const fetchFollowing = async () => {
      const followings = await getFollowings();
      setFollowings(followings.data as Follower[]);
    };
    fetchFollowing();
  }, []);
  return (
    <div className="w-3/5 flex flex-col gap-5">
      <div className="px-5 py-3 flex flex-col gap-2">
        <div className="flex justify-between items-center">
          <div className="text-xl font-bold">Followers</div>
          {followers.length !== 0 && <div className="w-50">
            <InputBox
              type="text"
              name="search"
              id="search"
              placeholder="Search..."
            />
          </div>}
        </div>
        <div className="flex justify-start items-center gap-5 overflow-x-auto hide-scrollbar">
          {followers.length === 0 && <div>No Followers Yet!</div>}
          {followers.length > 0 &&
            followers.map((follower, idx) => (
              <FriendsCard key={idx} follower={follower} />
            ))}
        </div>
      </div>

      <div className="px-5 py-3 flex flex-col gap-2">
        <div className="flex justify-between items-center">
          <div className="text-xl font-bold">Followings</div>
         {followings.length !== 0 && <div className="w-50">
            <InputBox
              type="text"
              name="search"
              id="search"
              placeholder="Search..."
            />
          </div>}
        </div>
        <div className="flex justify-start items-center gap-5 overflow-x-auto hide-scrollbar">
          {followings.length === 0 && <div>No Followings Yet!</div>}
          {followings.length > 0 &&
            followings.map((following, idx) => (
              <FriendsCard key={idx} following={following} />
            ))}
        </div>
      </div>
    </div>
  );
};

export default FriendsList;
