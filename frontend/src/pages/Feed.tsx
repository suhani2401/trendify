// import { useForm } from "react-hook-form";
// import { createPost } from "../api/feed.api";
import Sidebar from "../components/Feed/Sidebar";
import MiddleWindow from "../components/Feed/MiddleWindow";
import Suggestions from "../components/Feed/Suggestions";

const Feed = () => {
  // const { register, handleSubmit } = useForm();

  // // eslint-disable-next-line @typescript-eslint/no-explicit-any
  // const onSubmit = async (value: any) => {
  //   try {
  //     const formData = new FormData();
  //     formData.append("post", value.post[0]);
  //     formData.append("caption", value.caption);
  //     formData.append("post_at", value.post_at);
  //     const post = await createPost(formData);
  //     console.log(post);
  //   } catch (error) {
  //     console.log(error);
  //   }
  // };
  return (
    <>
      <div className="flex h-screen">
      <Sidebar />
      <MiddleWindow />
      <Suggestions />
      </div>
      {/* <form onSubmit={handleSubmit(onSubmit)}>
        <input type="file" {...register("post")} />
        <input type="text" {...register("caption")} className="outline" />
        <input type="datetime-local" {...register("post_at")} />
        <button type="submit" className="bg-black p-2 text-white">
          Submit
        </button>
      </form> */}
    </>
  );
};

export default Feed;
