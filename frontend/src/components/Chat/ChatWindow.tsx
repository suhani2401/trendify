import Button from "@/common/Button";
import InputBox from "@/common/InputBox";
import type { Follower, UsersSlice } from "@/interfaces";
import socket from "@/sockets";
import { yupResolver } from "@hookform/resolvers/yup";
import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { useSelector } from "react-redux";
import * as Yup from "yup";

interface Message {
  sender_id: string | undefined;
  room_id: string;
  message: string;
}

interface ChatProps {
  room_id: string;
  receiver: Follower | null;
}

const ChatWindow = ({ room_id, receiver }: ChatProps) => {
  const messageEndRef = useRef<HTMLDivElement>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const loggedInUser = useSelector((state: UsersSlice) => state.loggedInUser);

  // Scroll to bottom when messages update
  //not works now
  useEffect(() => {
    if (messageEndRef.current) {
      messageEndRef.current.scrollIntoView({
        behavior: "smooth",
        block: "end",
      });
    }
  }, [messages]);

  //join room and load messages
  useEffect(() => {
    if (!room_id) return;

    socket.emit("join-room", room_id);
    socket.on("load-messages", (msg: Message[]) => setMessages(msg));

    return () => {
      socket.off("load-messages");
    };
  }, [room_id]);

  //recieve new messages
  useEffect(() => {
    socket.on("receive-messages", (msg: Message) => {
      setMessages((prev) => [...prev, msg]);
    });

    return () => {
      socket.off("receive-messages");
    };
  }, []);

  const onsubmit = (value: { message: string }) => {
    socket.emit("send-messages", {
      sender_id: loggedInUser.user_id,
      room_id,
      message: value.message,
    });
    reset();
  };

  const validateMessageBox = Yup.object({
    message: Yup.string().trim().required("*Can't send empty messsage"),
  });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: { message: "" },
    resolver: yupResolver(validateMessageBox),
  });
  return (
    <div className="w-3/5 flex flex-col px-5 bg-gray-100">
      <div className="flex items-center gap-3 p-4 border-b border-black/20">
        <img
          src={receiver?.following?.profile.media_url}
          alt="profile"
          className="size-10 rounded-full"
        />
        <div>{receiver?.following?.username}</div>
      </div>
      <div className="flex-1 overflow-y-auto hide-scrollbar h-40 space-y-3 py-4 px-3" ref={messageEndRef}>
        {messages.length == 0 && (
          <div className="text-center text-xl text-black/60">
            Message Your Friend and <br /> Start the Conversation!
          </div>
        )}
        {messages.length > 0 &&
          messages.map((msg, idx) => (
            <div
              key={idx}
              className={
                msg.sender_id === loggedInUser.user_id
                  ? "flex justify-end gap-2"
                  : "flex flex-start gap-2"
              }
            >
              {msg.sender_id !== loggedInUser.user_id && (
                <img
                  src={receiver?.following?.profile.media_url}
                  alt="profile"
                  className="size-7 rounded-full"
                />
              )}
              <div
                className={
                  (msg.sender_id === loggedInUser.user_id
                    ? "bg-blue-500/20"
                    : "bg-black/10") +
                  " w-fit max-w-80 rounded-lg p-3 flex flex-col gap-2"
                }
              >
                <span className="text-sm text-black/60">
                  {msg.sender_id === loggedInUser.user_id
                    ? "You"
                    : receiver?.following?.username}
                </span>
                {msg.message}
              </div>
              {msg.sender_id === loggedInUser.user_id && (
                <img
                  src={loggedInUser.profile?.media_url}
                  alt="profile"
                  className="size-7 rounded-full"
                />
              )}
            </div>
          ))}
      </div>
      <form onSubmit={handleSubmit(onsubmit)}>
        <div className="flex justify-center items-start gap-4 border-t border-black/40 pb-4 pt-2 px-4">
          <div className="flex-1">
            <InputBox
              type="text"
              name="message"
              id="message"
              placeholder="Type message..."
              register={register("message")}
              error={errors.message}
            />
          </div>
          <Button
            type="submit"
            value="Send"
            styles="bg-black py-1.5 px-4 mt-2 rounded-xl hover:bg-gray-900 transition"
          />
        </div>
      </form>
    </div>
  );
};

export default ChatWindow;
