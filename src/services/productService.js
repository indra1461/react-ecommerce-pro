import axiosClient from "../api/axiosClient";
import ENDPOINTS from "../api/endpoints";

const getProducts = async () => {
  const response = await axiosClient.get(ENDPOINTS.PRODUCTS);
  return response.data;
};

export default getProducts;
