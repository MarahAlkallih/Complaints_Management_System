import Api from "../../app/Api"

export const GetCompsForEmpService = async ({ page = 1, limit = 10 } = {}) => {
  const res = await Api.get(`/complaints/getComplaintsForEmployee?page=${page}&limit=${limit}`);
  return res;
};

export const GetOneCompForEmpService = async (id) => {
  const res = await Api.get(`/complaints/getOneComplaintForEmployee/${id}`);
  return res;
};

export const EditCompService = async (id, data) => {
  const res = await Api.patch(`/complaints/updateStatusByEmployee/${id}`, data);
  return res;
};

export const AddNoteService = async (id, data) => {
  const res = await Api.post(`/complaints/notes/${id}`, data);
  return res;
};

export const AddInfoService = async (id, data) => {
  const res = await Api.post(`/complaints/requestAdditionalInfo/${id}`, data);
  return res;
};
