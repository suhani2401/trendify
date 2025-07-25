import AuthWrapper from "../../components/Auth/AuthWrapper";
import LoginForm from "../../components/Auth/LoginForm";

const Login = () => {
  return (
    <AuthWrapper title="Login to Trendify">
      <LoginForm />
    </AuthWrapper>
  );
};

export default Login;
