import Button from "@/common/Button";
import type { Follower } from "@/interfaces";

const FriendsCard = ({
  follower,
  following,
}: {
  follower?: Follower;
  following?: Follower;
}) => {
  return (
    <div className="flex flex-col justify-center items-center gap-3 w-fit p-5 shadow-lg rounded-lg">
      <img
        src={
          follower?.follower?.profile.media_url ||
          following?.following?.profile.media_url
        }
        alt="profile"
        className="size-25 rounded-full"
      />
      <span>
        {follower?.follower?.username || following?.following?.username}
      </span>
      <Button
        type="button"
        value="Following"
        styles="bg-black py-1 px-4 rounded-xl hover:bg-gray-900 transition"
      />
    </div>
  );
};

export default FriendsCard;
