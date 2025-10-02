import api from "../lib/api";
import type { PaginatedResponse } from "../models/pagination";
import { TUserFilter } from "@chat-widget/constants/types";
import { buildQuery } from "@chat-widget/utils/build-query";
import { User } from "@chat-widget/models/user";
import { API_END_POINTS } from "@chat-widget/constants/end-points";

const UserApi = {
  // GET: list users with filters + pagination
  async getUsers(filters: TUserFilter) {
    const query = buildQuery(filters);
    const res = await api.get<PaginatedResponse<User>>(API_END_POINTS.USERS.GET_LIST(query));
    const data = res.data;
    if (data.statusCode !== 200) {
      console.error("Error fetching users:", data.message);
    }
    return data.data;
  },
};

export default UserApi;
