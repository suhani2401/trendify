import Sidebar from "@/components/Layout/Sidebar";
import Suggestions from "@/components/Layout/Suggestions";
import { createStory, listStory } from "@/api/stories.api";
import React, { useEffect, useState, type ReactElement } from "react";
import type { FormatedStories, StoryDetails } from "@/interfaces";
import { toast } from "react-toastify";

interface LayoutProps {
  children: ReactElement<{ stories: FormatedStories[] }>;
  edit?: string
}
 
const Layout = ({ children, edit }: LayoutProps) => {
  const [stories, setStories] = useState<FormatedStories[]>([]);
  const [showStoryPopup, setShowStoryPopup] = useState(false);

  useEffect(() => {
    const fetchStories = async () => {
      const stories = await listStory();
      setStories(stories.data as FormatedStories[]);
    };
    fetchStories();
  }, []);

  const handleCreateStory = async (formData: FormData) => {
    const response = await createStory(formData);
    const newStory = response.data as StoryDetails;

    // Check if it's a scheduled story
    if (newStory?.status === "scheduled" && newStory.story_at) {
      toast.success(
        `Story scheduled for ${new Date(newStory.story_at).toLocaleString()}`
      );
      setShowStoryPopup(false);
      return;
    }

    setStories((prev) => {
      const groupIndex = prev.findIndex(
        (group) => group.user.user_id === newStory.user_id
      );

      if (groupIndex !== -1) {
        const AddStoryToExistingUserStory = {
          ...prev[groupIndex],
          stories: [
            ...prev[groupIndex].stories,
            {
              id: newStory.id,
              media_url: newStory.story_media.media_url,
              media_type: newStory.story_media.media_type,
              created_at: newStory.created_at,
            },
          ],
        };
        const updatedList = [...prev];
        updatedList[groupIndex] = AddStoryToExistingUserStory;

        return updatedList;
      } else {
        return [
          ...prev,
          {
            user: { user_id: newStory.user_id, ...newStory.user },
            stories: [
              {
                id: newStory.id,
                media_url: newStory.story_media.media_url,
                media_type: newStory.story_media.media_type,
                created_at: newStory.created_at,
              },
            ],
          },
        ];
      }
    });
    setShowStoryPopup(false);
  };
  return (
    <>
      <div className="flex h-screen">
        <Sidebar
          onCreate={handleCreateStory}
          popupOpen={showStoryPopup}
          setPopupOpen={setShowStoryPopup}
        />
        {React.cloneElement(children, { stories })}
        {edit !== "noSuggestion" && <Suggestions />}
      </div>
    </>
  );
};

export default Layout;
