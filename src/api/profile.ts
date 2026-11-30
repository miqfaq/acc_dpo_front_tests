import { AxiosInstance } from './axiosInstance';

export const ProfileApi = () => {
  const getAccType = async () => {
    // axiosGet должен возвращать тело ответа (r.data), а не весь AxiosResponse.
    // Если ваш axiosGet возвращает AxiosResponse — см. комментарий в slice.
    const raw = await AxiosInstance().axiosGet('/profile/getAccType');
    return raw;
  };
  return { getAccType };
};