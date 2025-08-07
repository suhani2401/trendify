import Button from "@/common/Button";
import InputBox from "@/common/InputBox";
import type { CreatePostDetails, UsersSlice } from "@/interfaces";
import { yupResolver } from "@hookform/resolvers/yup";
import { useForm } from "react-hook-form";
import { useSelector } from "react-redux";
import * as Yup from "yup";

interface Props {
  onCreate: (formData: FormData, isPopupOpen: boolean) => void;
}

const CreatePost = ({ onCreate }: Props) => {
  const loggedInUser = useSelector((state: UsersSlice) => state.loggedInUser);

  const validateCreatePost = Yup.object({
    caption: Yup.string().trim().optional(),
    post: Yup.mixed<FileList>()
      .nullable()
      .optional()
      .notRequired()
      .test(
        "at-least-one",
        "Either caption or media is required",
        function (value) {
          const { caption } = this.parent;
          const hasCaption =
            typeof caption === "string" && caption.trim().length > 0;
          const hasMedia = value instanceof FileList && value.length > 0;
          return hasCaption || hasMedia;
        }
      ),
    post_at: Yup.string().optional(),
  });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CreatePostDetails>({
    mode: "onTouched",
    resolver: yupResolver(validateCreatePost),
  });

  const onSubmit = (value: CreatePostDetails) => {
    console.log(value.post);
    const formData = new FormData();

    if (value.post && value.post.length > 0) {
      Array.from(value.post).forEach((file) => {
        formData.append("post", file);
      });
    }
    formData.append("caption", value.caption!);
    formData.append("post_at", value.post_at!);

    onCreate(formData, false);
    reset();
  };
  return (
    <div className="rounded-xl bg-gray-300 border border-black/5 p-5">
      <span className="text-lg">Create Post</span>
      <form onSubmit={handleSubmit(onSubmit)} className="mt-3">
        <div className="flex items-start gap-4">
          <img
            src={loggedInUser.profile?.media_url}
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
        <div className="flex justify-around items-center gap-5">
          <InputBox
            type="file"
            id="post"
            name="post"
            accept="image/*, video/*"
            register={register("post")}
            error={errors.post}
          />
          <InputBox
            type="datetime-local"
            id="post_at"
            name="post_at"
            min={new Date().toISOString()}
            register={register("post_at")}
            error={errors.post_at}
          />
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
