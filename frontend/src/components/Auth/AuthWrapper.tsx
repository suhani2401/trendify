import type { ReactNode } from "react";

interface AuthWrapperProps {
  title: string;
  children: ReactNode;
}
const AuthWrapper = ({ title, children }: AuthWrapperProps) => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-primary">
      <div className="w-full max-w-sm p-8 bg-secondary rounded-xl shadow-lg">
        <h2 className="text-2xl font-bold text-dark mb-6 text-center">
          {title}
        </h2>
        {children}
      </div>
    </div>
  );
}
 
export default AuthWrapper;