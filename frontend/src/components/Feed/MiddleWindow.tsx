import CreatePost from "./CreatePost";
import PostList from "./PostList";

const MiddleWindow = () => {
  return (
    <div className="w-3/5 flex flex-col overflow-hidden">
      <div className="text-xl font-bold px-5 py-3">Feeds</div>
      {/* <div>Stories</div> */}
      <PostList />
      <CreatePost />
    </div>
  );
};

export default MiddleWindow;
