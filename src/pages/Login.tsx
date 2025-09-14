import React from "react";
import { Chrome } from "lucide-react";

const Login: React.FC = () => {
  const handleGoogleLogin = () => {
    console.log("Login button clicked");

    // ✅ Use environment variable or fallback
    const backendUrl =
      import.meta.env.VITE_BACKEND_URL || "http://localhost:5000";
    const authUrl = `${backendUrl}/auth/google`;

    console.log("Redirecting to:", authUrl);

    try {
      window.location.href = authUrl;
    } catch (error) {
      console.error("Redirect failed:", error);
      alert("Login failed. Please try again.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        {/* Header */}
        <div className="text-center">
          <h2 className="mt-6 text-3xl font-extrabold text-gray-900">
            Sign in to your account
          </h2>
          <p className="mt-2 text-sm text-gray-600">
            Use your Google account to get started
          </p>
        </div>

        {/* Google Login Button */}
        <div className="mt-8 space-y-6">
          <button
            onClick={handleGoogleLogin}
            type="button"
            className="group relative w-full flex justify-center py-3 px-4 border border-transparent 
                       text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 
                       focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 
                       transition-colors duration-200"
          >
            <span className="absolute left-0 inset-y-0 flex items-center pl-3">
              <Chrome
                className="h-5 w-5 text-blue-200 group-hover:text-blue-100"
                aria-hidden="true"
              />
            </span>
            Sign in with Google
          </button>
        </div>

        {/* Divider */}
        <div className="mt-6">
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-300" />
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-gray-50 text-gray-500">
                Secure OAuth2 Authentication
              </span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center">
          <p className="text-xs text-gray-500">
            By signing in, you agree to our terms of service and privacy policy.
            Your data is secure and never shared with third parties.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
