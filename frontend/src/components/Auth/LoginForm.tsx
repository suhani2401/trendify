import Button from "../../common/Button";
import InputBox from "../../common/InputBox";

const LoginForm = () => {
  return (
    <form>
      <InputBox
        label="Username"
        type="text"
        name="username"
        id="username"
        placeholder="Username..."
      />
      <InputBox
        label="Password"
        type="password"
        name="password"
        id="password"
        placeholder="Enter Your Password..."
      />
      <p className="text-dark text-end mt-2">Forgot Password?</p>
      <Button
        type="submit"
        value="Login"
        styles="w-full bg-accent hover:bg-dark py-2 mt-3 rounded-xl"
      />
      <p className="text-dark text-center mt-3">Don't Have an Account?</p>
    </form>
  );
};

export default LoginForm;
