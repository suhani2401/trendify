import type { FormatedStories } from "@/interfaces";
import { useState } from "react";
import StoryView from "./StoryView";

const ListStories = (props: { storyFeed: FormatedStories[] }) => {
  const [openStory, setOpenStory] = useState<FormatedStories | null>(null);
  return (
    <div className="flex gap-4 overflow-x-auto px-4 py-2">
      {props.storyFeed.map((storyBlock) => (
        <div
          key={storyBlock.user.user_id}
          className="flex flex-col items-center cursor-pointer"
          onClick={() => setOpenStory(storyBlock)}
        >
          <img
            src={storyBlock.user.profile.media_url}
            alt="profile"
            className="size-14 rounded-full p-0.5 border-2 border-blue-600"
          />
          <span className="text-xs mt-1">{storyBlock.user.username}</span>
        </div>
      ))}

      {openStory && (
        <div className="fixed inset-0 backdrop-blur-xs z-50 flex items-center justify-center">
          <div className="relative">
            <div
              className="absolute top-1 right-3 text-3xl cursor-pointer font-bold text-black/30 z-10"
              onClick={() => setOpenStory(null)}
            >
              &times;
            </div>
            <StoryView
              userStories={openStory}
              onClose={() => setOpenStory(null)}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default ListStories;
