import { API_END_POINTS } from "@chat-widget/constants/end-points";
import api from "@chat-widget/lib/api";
import { ApiResponse } from "@chat-widget/models/api-response";
import { LoginDTO, UserDTO } from "@chat-widget/models/user";

export const LoginAPI = {
  async login(loginDto: LoginDTO) {
    try {
      const res = await api.post<any>(API_END_POINTS.AUTH.LOGIN, loginDto);
      if (res.data.statusCode !== 200) {
        console.error("Error:", res.data.message);
      }
      return res.data;
    } catch (error) {
      throw new Error("Failed to fetch data");
    }
  },

  async getMe() {
    try {
      const res = await api.get<ApiResponse<UserDTO>>(API_END_POINTS.AUTH.ME);
      if (res.data.statusCode !== 200) {
        console.error("Error:", res.data.message);
      }
      return res.data;
    } catch (error) {
      throw new Error("Failed to fetch data");
    }
  },
};
