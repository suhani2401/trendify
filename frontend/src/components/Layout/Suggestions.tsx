import { addFollowers, listSuggestions } from "@/api/friends.api";
import Button from "@/common/Button";
import InputBox from "@/common/InputBox";
import type { SuggestionList } from "@/interfaces";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

const Suggestions = () => {
  const [suggestions, setSuggestions] = useState<SuggestionList[]>([]);
  const [following, setFollowing] = useState<string[]>([]);

  useEffect(() => {
    const fetchSuggestions = async () => {
      const result = await listSuggestions();
      setSuggestions(result.data as SuggestionList[]);
    };

    fetchSuggestions();
  }, []);

  const handleFollow = async(following_id: string) => {
    await addFollowers(following_id);
    setFollowing((prev) => [following_id, ...prev]);
    toast.info("Followed!");
  }

  return (
    <div className="w-1/5 flex flex-col overflow-hidden">
      <div className="text-xl font-bold p-5">Suggestions</div>
      <div className="px-5"><InputBox type="text" name="search" id="search" placeholder="Search..." /></div>
      <div className="flex flex-col justify-center gap-3 p-5">
        {suggestions.length == 0 && <span className="text-black/50 text-center text-lg">No Suggestions Yet!</span>}
        {suggestions.map((suggestion) => (
          <div
            key={suggestion.user_id}
            className="flex justify-between items-center"
          >
            <div className="flex justify-center items-center gap-2">
              <img
                src={suggestion.profile.media_url}
                alt="profile"
                className="size-10 rounded-full p-0.5 border border-black/30"
              />
              <div>
                <p>{suggestion.username}</p>
                <span className="text-black/20">
                  {suggestion.fname} {suggestion.lname}
                </span>
              </div>
            </div>
            <Button
              type="button"
              value={following.includes(suggestion.user_id) ? "Following" : "Follow"}
              styles="bg-black text-sm py-1.5 px-4 rounded-full hover:bg-gray-900 transition"
              onclick={following.includes(suggestion.user_id) ? () => {} : () => handleFollow(suggestion.user_id)}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Suggestions;
