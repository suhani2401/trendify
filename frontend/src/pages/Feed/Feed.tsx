import Sidebar from "@/components/Feed/Sidebar";
import MiddleWindow from "@/components/Feed/MiddleWindow";
import Suggestions from "@/components/Feed/Suggestions";

const Feed = () => {
  return (
    <>
      <div className="flex h-screen">
        <Sidebar />
        <MiddleWindow />
        <Suggestions />
      </div>
    </>
  );
};

export default Feed;
