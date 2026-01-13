import Api from "../../app/Api";
export const addEmpService=async (data)=>{
  const req= await Api.post("/employee",data);
  console.log(req.data);
  return req.data;
}
export const getAllEmpService=async ()=>{
    const response =await Api.get("/employee");
    return response.data.data;
}
export const getEmpService=async (id)=>{
    const response =await Api.get(`/employee/${id}`);
    return response.data;
}
export const deleteEmpService=async ({id})=>{
    const response =await Api.delete(`/employee/${id}`);
    return response.data;
}
export const editEmpService=async (id,data)=>{
    const response =await Api.patch(`employee/${id}`,data);
    return response.data;
}
export const activeEmpService = async (id) => {
    const response = await Api.get(`/employee/${id}/active`);
    console.log(response.data);
    return response.data;
}
export const inactiveEmpService = async (id) => {
    const response = await Api.get(`/employee/${id}/inActive`);
    console.log(response.data);
    return response.data;
}