import createAxios from "../components/createAxios";

const api = createAxios();

const BASE_URL = process.env.EXPO_PUBLIC_API_URL;

export const getPeople = () => {
  return api.get(`${BASE_URL}/people`);
};