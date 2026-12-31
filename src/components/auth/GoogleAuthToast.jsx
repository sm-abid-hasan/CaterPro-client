"use client";
import { useEffect } from "react";
import toast from "react-hot-toast";

export default function GoogleAuthToast() {
  useEffect(() => {
    const url = new URL(window.location.href);
    const result = url.searchParams.get("google");
    if (!result) return;

    url.searchParams.delete("google");
    window.history.replaceState(
      null,
      "",
      `${url.pathname}${url.search}${url.hash}`,
    );

    if (result === "signup-new") {
      toast.success(
        "Account created successfully with Google. Welcome to CaterPro!",
        { duration: 6000 },
      );
    } else if (result === "signup-existing") {
      toast(
        "This Google account is already registered, so we logged you in to your existing account.",
        { icon: "⚠️", duration: 7000 },
      );
    } else if (result === "login-new") {
      toast.success(
        "No account was found for this Google account, so we created one for you. Welcome to CaterPro!",
        { duration: 6000 },
      );
    } else if (result === "login-existing") {
      toast.success("Welcome back!");
    }
  }, []);

  return null;
}
