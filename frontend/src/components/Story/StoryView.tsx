import type { FormatedStories } from "@/interfaces";
import moment from "moment";
import { useEffect, useState } from "react";
import Stories from "react-insta-stories";

interface StoryViewData {
  url: string;
  type: string;
  header: {
    heading: string;
    profileImage: string;
    subheading: string;
  };
}

const StoryView = (props: {
  userStories: FormatedStories;
  onClose: () => void;
}) => {
  const [storyContent, setStoryContent] = useState<StoryViewData[]>([]);
  useEffect(() => {
    if (props.userStories) {
      const items = props.userStories.stories.map((story) => ({
        url: story.media_url ?? "",
        type: story.media_type === "video" ? "video" : "image",
        header: {
          heading: props.userStories.user.username ?? "",
          profileImage: props.userStories.user.profile.media_url ?? "",
          subheading: moment(story.created_at).fromNow(),
        },
      }));
      setStoryContent(items);
    }
  }, [props.userStories]);
  return (
<>
      {storyContent.length === 0 ? (
        <div>No stories to show</div>
      ) : (
        <Stories
          stories={storyContent}
          defaultInterval={4000}
          width="50vw"
            height="100vh"
          onAllStoriesEnd={props.onClose}
        />
      )}
    </>
  );
};

export default StoryView;
