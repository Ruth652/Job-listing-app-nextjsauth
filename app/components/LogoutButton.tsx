"use client";
import { signOut } from "next-auth/react";

import { useRouter } from "next/navigation";
type Props = {
  onLogout: () => void;
};
const LogoutButton = ({ onLogout }: Props) => {
  const router = useRouter();

  const handleLogout = async () => {
    await signOut({ callbackUrl: "/JobList" });
    onLogout();
  };

  return (
    <button
      onClick={handleLogout}
      className="bg-red-600 text-sm text-white px-3 py-1 ml-2  hover:bg-red-700 font-semibold rounded shadow"
    >
      Logout
    </button>
  );
};

export default LogoutButton;
