// src/api/api.js

import createAxios from "../components/createAxios";

const api = createAxios();


const BASE_URL = "http://192.168.1.6:3000";

export const getPeople = () => {
  return api.get(`${BASE_URL}/people`);
};