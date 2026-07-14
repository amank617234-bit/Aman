"use client";

import Link from "next/link";
import { useAuthForm } from "./hooks/useAuthForm";
import LoginForm from "./components/LoginForm";
import SignUpForm from "./components/SignUpForm";

export default function LoginPage() {
  const {
    isSignUp, setIsSignUp,
    loading, error, setError, success, setSuccess,
    loginEmail, setLoginEmail,
    loginPassword, setLoginPassword,
    signUpName, setSignUpName,
    signUpEmail, setSignUpEmail,
    signUpPassword, setSignUpPassword,
    signUpConfirmPassword, setSignUpConfirmPassword,
    handleLogin, handleSignUp
  } = useAuthForm();

  return (
    <div className="grid-container flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-2xl">

        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-14 h-14 bg-blue-600 rounded-xl mb-4 shadow-lg">
            <span className="text-white font-bold text-2xl">
              E
            </span>
          </div>

          <h1 className="text-3xl font-bold text-white">
            Digital Expansion ERP
          </h1>

          <p className="text-slate-400 mt-2">
            Manage your business efficiently
          </p>
        </div>

        {/* Card */}
        <div className="outer w-full">
          <div className="dot"></div>

          <div className="card">

            <div className="ray"></div>

            <div className="line topl"></div>
            <div className="line leftl"></div>
            <div className="line bottoml"></div>
            <div className="line rightl"></div>

            {/* Tabs */}
            <div className="flex gap-4 mb-8 w-full z-10">
              {/* Login Tab */}
              <button
                onClick={() => {
                  setIsSignUp(false);
                  setError("");
                  setSuccess("");
                }}
                className={`relative flex-1 py-4 rounded-2xl overflow-hidden transition-all duration-500 border ${!isSignUp
                  ? "bg-blue-600 border-blue-400 shadow-[0_0_25px_rgba(59,130,246,0.5)] text-white"
                  : "bg-slate-900 border-slate-700 text-slate-300 hover:border-blue-500"
                  }`}
              >
                <span className="relative z-10 text-xl font-semibold">
                  Login
                </span>

                {!isSignUp && (
                  <span className="absolute inset-0 bg-gradient-to-r from-blue-500 via-blue-600 to-indigo-600 animate-pulse opacity-80"></span>
                )}
              </button>

              {/* Signup Tab */}
              <button
                onClick={() => {
                  setIsSignUp(true);
                  setError("");
                  setSuccess("");
                }}
                className={`relative flex-1 py-4 rounded-2xl overflow-hidden transition-all duration-500 border ${isSignUp
                  ? "bg-blue-600 border-blue-400 shadow-[0_0_25px_rgba(59,130,246,0.5)] text-white"
                  : "bg-slate-900 border-slate-700 text-slate-300 hover:border-blue-500"
                  }`}
              >
                <span className="relative z-10 text-xl font-semibold">
                  Sign Up
                </span>

                {isSignUp && (
                  <span className="absolute inset-0 bg-gradient-to-r from-blue-500 via-blue-600 to-indigo-600 animate-pulse opacity-80"></span>
                )}
              </button>
            </div>

            {/* Error */}
            {error && (
              <div className="w-full mb-4 p-3 rounded-lg bg-red-500/20 border border-red-500 text-red-300 text-sm z-10">
                {error}
              </div>
            )}

            {/* Success */}
            {success && (
              <div className="w-full mb-4 p-3 rounded-lg bg-green-500/20 border border-green-500 text-green-300 text-sm z-10">
                {success}
              </div>
            )}

            {/* FORM */}
            {!isSignUp ? (
              <LoginForm
                loginEmail={loginEmail}
                setLoginEmail={setLoginEmail}
                loginPassword={loginPassword}
                setLoginPassword={setLoginPassword}
                loading={loading}
                handleLogin={handleLogin}
                setIsSignUp={setIsSignUp}
              />
            ) : (
              <SignUpForm
                signUpName={signUpName}
                setSignUpName={setSignUpName}
                signUpEmail={signUpEmail}
                setSignUpEmail={setSignUpEmail}
                signUpPassword={signUpPassword}
                setSignUpPassword={setSignUpPassword}
                signUpConfirmPassword={signUpConfirmPassword}
                setSignUpConfirmPassword={setSignUpConfirmPassword}
                loading={loading}
                handleSignUp={handleSignUp}
                setIsSignUp={setIsSignUp}
              />
            )}
          </div>
        </div>
        {/* Footer */}
        <div className="mt-6 text-center text-sm text-slate-400">
          <Link
            href="/"
            className="hover:text-blue-400 transition"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
