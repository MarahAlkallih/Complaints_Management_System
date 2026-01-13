import Api from "../../app/Api";

export const loginAdminService = async (data) => {
  const response = await Api.post("/auth/login-admin", data);
  return response.data;
};