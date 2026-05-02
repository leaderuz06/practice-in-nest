import api from "@/lib/axios"

export const loginUser = async (email: string, password: string) => {
    const { data } = await api.post("/auth/login", { email, password });
  
    localStorage.setItem("accessToken", data.accessToken);
    document.cookie = `accessToken=${data.accessToken}; path=/`;
  
    return data;
  };

export const registerUser = async (payload: any) => {
    const {data} = await api.post('/auth/register', payload)
    return data
}


export const logoutUser = async () => {
    await api.post("/auth/logout");
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
  };

  export const getProfile = async () => {
    const { data } = await api.get("/user/profile");
    return data;
  };