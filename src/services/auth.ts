import instance from "./instance";

interface LoginPayload {
  email: string;
  password: string;
}

export const login = async (data: LoginPayload) => {
  const url = `/login`;
  return instance.post(url, data);
};
