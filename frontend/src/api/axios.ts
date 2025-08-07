import axios, { type AxiosRequestConfig } from "axios";
import type {
  CreateCommentDetails,
  LoginDetails,
  UserDetails,
} from "@/interfaces";

axios.defaults.baseURL = import.meta.env.VITE_API_URL;
axios.defaults.withCredentials = true;

export const getApi = <T>(url: string, config?: AxiosRequestConfig) =>
  axios.get<T>(url, config);

export const postApi = <T>(
  url: string,
  data:
    | LoginDetails
    | UserDetails
    | FormData
    | { post_id: string }
    | { following_id: string }
    | CreateCommentDetails
    | { searchString: string },
  config?: AxiosRequestConfig
) => axios.post<T>(url, data, config);

export const putApi = <T>(url: string, data: { post_id: string }) =>
  axios.put<T>(url, data);

export const deleteApi = <T>(
  url: string,
  data?: { post_id: string },
  config?: AxiosRequestConfig
) => axios.delete<T>(url, { ...config, data });
