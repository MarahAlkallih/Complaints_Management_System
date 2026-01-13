import Api from "../../app/Api";
export const addGovService=async (data)=>{
    console.log(data);

  const req= await Api.post("/government",data);
 
  return req.data;
}
export const getAllGovService=async ()=>{
    const response =await Api.get("/government");
    console.log(response.data.data);
    return response.data;
}
export const getActiveGovService=async ()=>{
    const response =await Api.get("/government/Active");
    console.log(response.data.data);
    return response.data.data;
}
export const getInActiveGovService=async ()=>{
    const response =await Api.get("/government/inActive");
    console.log(response.data.data);
    return response.data.data;
}
export const getGovService = async (id) => {
    const response = await Api.get(`/government/${id}`);
    console.log(response.data);
    return response.data;
}
export const getEmpGovService = async (id) => {
    const response = await Api.get(`/government/${id}/showEmployee`);
    console.log(response.data.employees);
    return response.data.employees;
}
export const deleteGovService=async (id)=>{
    const response =await Api.delete(`/government/${id}`);
    return response.data;
}
export const editGovService=async (id,data)=>{
    const response =await Api.patch(`/government/${id}`,data);
    console.log("111",response.data)
    return response.data;
}
export const activeGovService = async (id) => {
    const response = await Api.get(`/government/${id}/Active`);
    console.log(response.data);
    return response.data;
}
export const inactiveGovService = async (id) => {
    const response = await Api.get(`/government/${id}/inActive`);
    console.log(response.data);
    return response.data;
}