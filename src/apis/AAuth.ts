import { API_END_POINTS } from "@/constants/end-points";
import api from "@/lib/api";

export const AuthAPI = {
  async sendOTP(email: string) {
    try {
      const res = await api.post(API_END_POINTS.AUTH.FORGOT_PASSWORD, { email });
      return res.data;
    } catch (error: any) {
      console.error("❌ Send OTP failed:", error.response?.data || error);
      throw error;
    }
  },
  async resetPassword(email: string, code: string, newPassword: string) {
    try {
      const res = await api.post(API_END_POINTS.AUTH.RESET_PASSWORD, {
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
      const res = await api.post(API_END_POINTS.AUTH.CHANGE_PASSWORD, {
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
