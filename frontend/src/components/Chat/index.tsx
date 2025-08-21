import ChatWindow from "./ChatWindow";
import UsersList from "./UsersList";
import type { Follower, UsersSlice } from "@/interfaces";
import { useEffect, useState } from "react";
import { getFollowings } from "@/api/friends.api";
import socket from "@/sockets";
import { useSelector } from "react-redux";

const Chat = () => {
  const [users, setUsers] = useState<Follower[]>([]);
  const [activeRoomId, setActiveRoomId] = useState("");
  const [receiver, setReceiver] = useState<Follower | null>(null);
  const loggedInUser = useSelector((state: UsersSlice) => state.loggedInUser);

  useEffect(() => {
    const fetchUsers = async () => {
      const users = await getFollowings();
      setUsers(users.data as Follower[]);
    };
    fetchUsers();
  }, []);

  const handleClickOnUser = (receiver_id: string) => {
    const selectedUser = users.find((u) => u.following_id === receiver_id);
    if (!selectedUser) return;

    setReceiver(selectedUser);

    socket.emit("get-create-room", loggedInUser.user_id, receiver_id);
    socket.once("room-created", async ({ room_id }) => {
      setActiveRoomId(room_id);
      socket.emit("join-room", room_id);
    });
  };
  return (
    <>
      <UsersList users={users} handleClick={handleClickOnUser} />
      {!activeRoomId && !receiver && (
        <div className="w-3/5 h-full m-auto flex justify-center items-center text-center text-xl text-black/60 bg-gray-100">
          Select a Chat and <br /> Start Conversation with you Friend
        </div>
      )}
      {activeRoomId && (
        <ChatWindow room_id={activeRoomId} receiver={receiver} />
      )}
    </>
  );
};

export default Chat;
