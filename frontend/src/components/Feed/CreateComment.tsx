import Button from "@/common/Button";
import InputBox from "@/common/InputBox";
import type { CreateCommentDetails } from "@/interfaces";
import { yupResolver } from "@hookform/resolvers/yup";
import { SendHorizonal } from "lucide-react";
import { useForm } from "react-hook-form";
import * as Yup from "yup";

interface Props {
  onCreate: (comment: CreateCommentDetails) => void;
  post_id: string;
}

const CreateComment = (props: Props) => {
  const validateCommentBox = Yup.object({
    comment_text: Yup.string().trim().required("*Can't send empty comment"),
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CreateCommentDetails>({
    defaultValues: { comment_text: "" },
    resolver: yupResolver(validateCommentBox),
  });

  return (
    <form
      onSubmit={handleSubmit(props.onCreate)}
      className="flex justify-center items-center gap-5"
    >
      <InputBox
        type="text"
        name="comment_text"
        id="comment_text"
        placeholder="Comment..."
        register={register("comment_text")}
        error={errors.comment_text}
        styles="mt-2"
      />
      <Button
        type="submit"
        value={<SendHorizonal className="size-4" />}
        styles="bg-black py-2 px-5 mt-5 rounded-xl hover:bg-gray-900 transition"
      />
    </form>
  );
};

export default CreateComment;
