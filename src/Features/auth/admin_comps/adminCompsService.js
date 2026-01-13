import Api from "../../../app/Api"

export const GetCompsForAdminService = async ({ page = 1, limit = 10 } = {}) => {
  const res = await Api.get(`/complaints/admin?page=${page}&limit=${limit}`);
  return res;
};
export const GetVersionService = async (id) => {
  const res = await Api.get(`/complaints/admin/${id}/versions`);
  return res;
};
export const GetOneCompService = async (id) => {
  const res = await Api.get(`/complaints/admin/${id}`);
  return res;
};
export const BackupService = async () => {
  const res = await Api.get(`/backup`);
  return res;
};
