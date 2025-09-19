import api from "@/lib/api";

export const AuthAPI = {
  async sendOTP(email: string) {
    try {
      const res = await api.post("/auth/forgot-password", { email });
      return res.data;
    } catch (error: any) {
      console.error("❌ Send OTP failed:", error.response?.data || error);
      throw error;
    }
  },
  async resetPassword(email: string, code: string, newPassword: string) {
    try {
      const res = await api.post("/auth/reset-password", {
        email,
        code,
        newPassword,
      });
      return res.data;
    } catch (error: any) {
      console.error("❌ Reset password failed:", error.response?.data || error);
      throw error;
    }
  },
  async changePassword(oldPassword: string, newPassword: string) {
    try {
      const res = await api.post("/auth/change-password", {
        oldPassword,
        newPassword,
      });
      return res.data;
    } catch (error: any) {
      console.error("❌ Change password failed:", error.response?.data || error);
      throw error;
    }
  },
};
