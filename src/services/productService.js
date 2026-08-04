import axiosClient from "../api/axiosClient";
import ENDPOINT from "../api/endpoints";

export default getProducts = () => {
  return axiosClient.get(ENDPOINT.PRODUCTS);
};
