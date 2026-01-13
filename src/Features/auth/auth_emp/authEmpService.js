import Api from "../../../app/Api.js"

export const loginEmpService = async (data) => {
  return await Api.post("auth/login-employee", data); 
};
