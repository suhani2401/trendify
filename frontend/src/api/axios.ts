import axios, { type AxiosRequestConfig } from "axios";
import type { LoginDetails, UserDetails } from "../interfaces";

axios.defaults.baseURL = import.meta.env.VITE_API_URL;
axios.defaults.withCredentials = true;

export const getApi = <T>(url: string, config?: AxiosRequestConfig) =>
  axios.get<T>(url, config);

export const postApi = <T>(url: string, data: LoginDetails | UserDetails | FormData) => axios.post<T>(url, data);

export const putApi = <T>(url: string, data: T) => axios.put<T>(url, data);
