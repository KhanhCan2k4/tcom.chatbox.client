import api from "../lib/api";
import type { PaginatedResponse } from "../models/pagination";
import { TUserFilter } from "@/constants/types";
import { buildQuery } from "@/utils/build-query";
import { User } from "@/models/user";

const UserApi = {
  // GET: list users with filters + pagination
  async getUsers(filters: TUserFilter) {
    const query = buildQuery(filters);
    const res = await api.get<PaginatedResponse<User>>(`/users/list?${query}`);
    const data = res.data;
    if (data.statusCode !== 200) {
      console.error("Error fetching users:", data.message);
    }
    return data.data;
  },
};

export default UserApi;
