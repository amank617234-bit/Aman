import { signIn } from "next-auth/react";

interface SignUpFormProps {
  signUpName: string;
  setSignUpName: (val: string) => void;
  signUpEmail: string;
  setSignUpEmail: (val: string) => void;
  signUpPassword: string;
  setSignUpPassword: (val: string) => void;
  signUpConfirmPassword: string;
  setSignUpConfirmPassword: (val: string) => void;
  loading: boolean;
  handleSignUp: (e: React.FormEvent) => void;
  setIsSignUp: (val: boolean) => void;
}

export default function SignUpForm({
  signUpName, setSignUpName,
  signUpEmail, setSignUpEmail,
  signUpPassword, setSignUpPassword,
  signUpConfirmPassword, setSignUpConfirmPassword,
  loading,
  handleSignUp,
  setIsSignUp
}: SignUpFormProps) {
  return (
    <form onSubmit={handleSignUp} className="space-y-6 w-full max-w-xl mx-auto z-10">
      <div className="input-container">
        <input
          required
          type="text"
          placeholder="Full Name"
          value={signUpName}
          onChange={(e) => setSignUpName(e.target.value)}
        />
      </div>

      <div className="input-container">
        <input
          required
          type="email"
          placeholder="Email Address"
          value={signUpEmail}
          onChange={(e) => setSignUpEmail(e.target.value)}
        />
      </div>

      <div className="input-container">
        <input
          required
          type="password"
          placeholder="Password"
          value={signUpPassword}
          onChange={(e) => setSignUpPassword(e.target.value)}
        />
      </div>

      <div className="input-container">
        <input
          required
          type="password"
          placeholder="Confirm Password"
          value={signUpConfirmPassword}
          onChange={(e) => setSignUpConfirmPassword(e.target.value)}
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="relative inline-flex items-center justify-center w-full px-8 py-3 overflow-hidden tracking-tighter text-white bg-gray-900 rounded-lg group border border-slate-700"
      >
        <span className="absolute w-0 h-0 transition-all duration-500 ease-out bg-blue-600 rounded-full group-hover:w-96 group-hover:h-96"></span>
        <span className="absolute inset-0 w-full h-full -mt-1 rounded-lg opacity-30 bg-gradient-to-b from-transparent via-transparent to-gray-200"></span>
        <span className="relative text-base font-semibold">
          {loading ? "Creating Account..." : "Create Account"}
        </span>
      </button>

      <div className="flex justify-center mt-4">
        <button
          type="button"
          onClick={() => signIn("google", { callbackUrl: "/dashboard" })}
          className="google-btn"
        >
          <svg xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid" viewBox="0 0 256 262">
            <path fill="#4285F4" d="M255.878 133.451c0-10.715-.87-18.694-2.746-26.958H130.55v48.448h71.947c-1.45 12.04-9.283 30.172-26.686 42.36l-.244 1.622 38.755 29.992 2.684.269c24.654-22.755 38.872-56.246 38.872-95.733"/>
            <path fill="#34A853" d="M130.55 261.1c35.248 0 64.817-11.629 86.455-31.66l-41.195-31.883c-11.024 7.685-25.824 13.061-45.26 13.061-34.52 0-63.8-22.755-74.258-54.255l-1.53.13-40.298 31.154-.526 1.466C35.393 233.67 79.49 261.1 130.55 261.1"/>
            <path fill="#FBBC05" d="M56.292 156.363c-2.746-7.979-4.331-16.54-4.331-25.401 0-8.86 1.585-17.421 4.187-25.4l-.073-1.731-40.803-31.655-1.335.635A130.075 130.962 0 000 130.962c0 20.745 4.976 40.397 13.938 58.15l42.354-32.75"/>
            <path fill="#EB4335" d="M130.55 50.479c24.51 0 41.05 10.57 50.477 19.431l36.84-35.976C195.221 12.189 165.798 0 130.55 0 79.49 0 35.393 27.43 13.938 72.811l42.21 32.75c10.602-31.5 39.882-54.255 74.402-54.255"/>
          </svg>
          Continue with Google
        </button>
      </div>

      <p className="text-sm text-slate-400 text-center">
        Already have an account?{" "}
        <button type="button" onClick={() => setIsSignUp(false)} className="text-blue-400">
          Login
        </button>
      </p>
    </form>
  );
}
