"use client";

import { LoginAPI } from "@chat-widget/apis/ALogin";
import { TOKEN } from "@chat-widget/constants/token";
import { UserDTO } from "@chat-widget/models/user";
import Cookies from "js-cookie";
import { createContext, ReactNode, useContext, useEffect, useState } from "react";

interface UserContextType {
  user: UserDTO | null;
  setUser: (user: UserDTO | null) => void;
  setLoading: (loading: boolean) => void;
  isAuthenticated: boolean;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export function UserProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<UserDTO | null>(null);
  const [loading, setLoading] = useState(true);
  const fetchUser = async () => {
    try {
      const res = await LoginAPI.getMe();
      setUser(res.data);
    } catch (err) {
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const token = Cookies.get(TOKEN.ACCESS);
    if (!token) {
      setLoading(false);
      return;
    }
    fetchUser();
  }, []);

  if (loading) return null;

  return (
    <UserContext.Provider
      value={{ user, setUser, setLoading, isAuthenticated: !(loading || !user) }}
    >
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  const ctx = useContext(UserContext);
  if (!ctx) {
    throw new Error("useUser must be used within a UserProvider");
  }
  return ctx;
}
