import InputBox from "@/common/InputBox";
import type { Follower } from "@/interfaces";
import { useState } from "react";

interface Users {
  handleClick: (user_id: string) => void;
  users: Follower[];
}

const UsersList = ({ handleClick, users }: Users) => {
  const [isUserSelected, SetIsUserSelected] = useState(false);
  return (
    <div className="w-1/5 flex flex-col gap-5 p-5 border-r border-black/20 bg-gray-100">
      <div className="text-xl font-bold">Chat</div>
      <div>
        <InputBox
          type="text"
          name="search"
          id="search"
          placeholder="Search..."
        />
      </div>
      <div className="flex flex-col gap-3">
        {users.map((user, idx) => (
          <div
            key={idx}
            className={
              (isUserSelected ? "bg-purple-950/10 " : "bg-black/5 ") +
              "flex items-center gap-5 p-3 cursor-pointer hover:bg-purple-950/5 transition delay-100 shadow-md"
            }
            onClick={() => {
              SetIsUserSelected(!isUserSelected);
              handleClick(user.following_id);
            }}
          >
            <img
              src={user.following?.profile.media_url}
              alt="profile"
              className="size-10 rounded-full"
            />
            <div>{user.following?.username}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UsersList;
