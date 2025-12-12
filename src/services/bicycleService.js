import axiosClient from "../api/axiosclient";

export const bicycleService = {
  getAll: () => axiosClient.get("/Bicycles"),
  getById: (id) => axiosClient.get(`/Bicycles/${id}`),
  create: (data) => axiosClient.post("/Bicycles", data),
  delete: (id) => axiosClient.delete(`/Bicycles/${id}`),
  updateStage: (id, stage) => axiosClient.put(`/Bicycles/${id}/stage`, { stage }),
  updateSubItemStage: (subItemId, stage) => 
    axiosClient.put(`/SubItems/${subItemId}/stage`, { stage }),
  updateSubItemQuantity: (subItemId, quantity) => 
    axiosClient.put(`/SubItems/${subItemId}/quantity`, { quantity }),
};
