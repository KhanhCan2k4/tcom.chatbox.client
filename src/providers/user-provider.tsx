"use client";

import { LoginAPI } from "@/apis/ALogin";
import { TOKEN } from "@/constants/token";
import { UserDTO } from "@/models/user";
import Cookies from "js-cookie";
import { createContext, ReactNode, useContext, useEffect, useState } from "react";

interface UserContextType {
  user: UserDTO | null;
  setUser: (user: UserDTO | null) => void;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export function UserProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<UserDTO | null>(null);
  const fetchUser = async () => {
    try {
      const res = await LoginAPI.getMe();
      setUser(res.data);
    } catch (err) {
      console.error("getMe failed:", err);
      setUser(null);
    }
  };

  useEffect(() => {
    const token = Cookies.get(TOKEN.ACCESS);
    if (!token) return;
    if (token) {
      fetchUser();
    }
  }, []);

  return <UserContext.Provider value={{ user, setUser }}>{children}</UserContext.Provider>;
}

export function useUser() {
  const ctx = useContext(UserContext);
  if (!ctx) {
    throw new Error("useUser must be used within a UserProvider");
  }
  return ctx;
}
