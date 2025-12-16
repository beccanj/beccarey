import api from "./api";
import { API_ENDPOINTS } from "../utils/constants";

export const getProducts = async () => {
  const response = await api.get(API_ENDPOINTS.GET_PRODUCTS);
  return response.data;
};