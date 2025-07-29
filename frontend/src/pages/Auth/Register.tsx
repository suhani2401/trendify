import AuthWrapper from "../../components/Auth/AuthWrapper";
import RegisterForm from "../../components/Auth/RegisterForm";

const Register = () => {
  return (
    <AuthWrapper title="Create An Account">
      <RegisterForm />
    </AuthWrapper>
  );
};

export default Register;
