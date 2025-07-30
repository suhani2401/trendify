import { createPost } from "@/api/feed.api";
import Button from "@/common/Button";
import InputBox from "@/common/InputBox";
import type { CreatePostDetails, UsersSlice } from "@/interfaces";
import { FolderUp } from "lucide-react";
import { useForm } from "react-hook-form";
import { useSelector } from "react-redux";

const CreatePost = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CreatePostDetails>({
    mode: "onTouched",
  });
  const loggedInUser = useSelector((state: UsersSlice) => state.loggedInUser);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const onSubmit = async (value: any) => {
    try {
      const formData = new FormData();
      formData.append("post", value.post[0]);
      formData.append("caption", value.caption);
      formData.append("post_at", value.post_at);
      const post = await createPost(formData);
      console.log(post);
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <div className="px-4">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="rounded-xl bg-neutral-950/10 p-5"
      >
        <div className="flex items-start gap-4">
          <img
            src={loggedInUser.profile}
            alt=""
            className="size-8 rounded-full"
          />
          <div className="flex-1">
            <InputBox
              type="text"
              id="caption"
              name="caption"
              register={register("caption")}
              error={errors.caption}
              styles="!-mt-3"
            />
          </div>
        </div>
        <div className="flex justify-between items-center">
          <div className="flex justify-center items-center gap-3">
            <InputBox
              label={<FolderUp />}
              type="file"
              id="post"
              name="post"
              register={register("post")}
              error={errors.post}
            />
            <InputBox
              // label={<CalendarDays className="size-5" />}
              type="datetime-local"
              id="post_at"
              name="post_at"
              register={register("post_at")}
              error={errors.post_at}
            />
          </div>
          <Button
            type="submit"
            value="Send"
            styles="bg-black py-1 px-4 mt-5 rounded-full hover:bg-gray-900 transition"
          />
        </div>
      </form>
    </div>
  );
};

export default CreatePost;
