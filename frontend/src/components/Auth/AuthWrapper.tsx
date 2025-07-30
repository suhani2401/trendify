import { SquareArrowDownRight } from "lucide-react";
import type { ReactNode } from "react";

interface AuthWrapperProps {
  title: string;
  children: ReactNode;
}
const AuthWrapper = ({ title, children }: AuthWrapperProps) => {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="bg-gradient-to-b from-blue-100 to-white p-8 rounded-2xl shadow-xl w-full max-w-sm">
        <div className="flex justify-center items-center mb-6">
          <div className="bg-gray-100 flex justify-center align-middle p-3 rounded-xl">
            <SquareArrowDownRight />
          </div>
        </div>

        <h2 className="text-center text-xl font-semibold text-gray-800 mb-2">
          {title}
        </h2>
        <p className="text-center text-sm text-gray-500 mb-6">
          Where moments become memories.
          <br /> Say more than just hello.
        </p>
        {children}
      </div>
    </div>
  );
};

export default AuthWrapper;
