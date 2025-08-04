import Button from "@/common/Button";
import InputBox from "@/common/InputBox";
import type { CreateStoryDetails } from "@/interfaces";
import { useForm } from "react-hook-form";

const CreateStory = (props: { onCreate: (formData: FormData) => void }) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CreateStoryDetails>({
    mode: "onTouched",
  });

  const onSubmit = (value: CreateStoryDetails) => {
    const formData = new FormData();

    if (value.story && value.story.length > 0) {
      Array.from(value.story).forEach((file) => {
        formData.append("story", file);
      });
    }
    formData.append("story_at", value.story_at!);

    props.onCreate(formData);
    reset();
  };
  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="rounded-xl bg-neutral-950/10 p-5 flex flex-col gap-3"
    >
      <InputBox
        type="file"
        id="story"
        name="story"
        register={register("story")}
        error={errors.story}
      />
      <InputBox
        type="datetime-local"
        id="story_at"
        name="story_at"
        min={new Date().toISOString()}
        register={register("story_at")}
        error={errors.story_at}
      />
      <Button
        type="submit"
        value="Create"
        styles="bg-black py-1 px-4 mt-5 rounded-full hover:bg-gray-900 transition"
      />
    </form>
  );
};

export default CreateStory;
