import { useState } from "react";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";

export function useAuthForm() {
  const router = useRouter();

  const [isSignUp, setIsSignUp] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Login State
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState(""); 

  // Signup State
  const [signUpName, setSignUpName] = useState("");
  const [signUpEmail, setSignUpEmail] = useState("");
  const [signUpPassword, setSignUpPassword] = useState("");
  const [signUpConfirmPassword, setSignUpConfirmPassword] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    setLoading(true);
    setError("");

    const result = await signIn("credentials", {
      email: loginEmail,
      password: loginPassword,
      redirect: false,
    });

    setLoading(false);

    if (result?.error) {
      setError("Invalid email or password");
      return;
    }

    router.push("/dashboard");
  };

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();

    setLoading(true);
    setError("");
    setSuccess("");

    if (signUpPassword !== signUpConfirmPassword) {
      setError("Passwords do not match");
      setLoading(false);
      return;
    }

    try {
      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: signUpName,
          email: signUpEmail,
          password: signUpPassword,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || "Failed to create account");
        setLoading(false);
        return;
      }

      setSuccess("Account created successfully!");

      setTimeout(async () => {
        const result = await signIn("credentials", {
          email: signUpEmail,
          password: signUpPassword,
          redirect: false,
        });

        if (result?.ok) {
          router.push("/dashboard");
        }
      }, 1500);
    } catch {
      setError("Something went wrong");
    }

    setLoading(false);
  };

  return {
    isSignUp, setIsSignUp,
    loading, error, setError, success, setSuccess,
    loginEmail, setLoginEmail,
    loginPassword, setLoginPassword,
    signUpName, setSignUpName,
    signUpEmail, setSignUpEmail,
    signUpPassword, setSignUpPassword,
    signUpConfirmPassword, setSignUpConfirmPassword,
    handleLogin, handleSignUp
  };
}
