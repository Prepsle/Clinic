import axios, { AxiosHeaders } from "axios";

const axiosInterceptors = axios.create({
    baseURL: "http://localhost:8080/api",
})

axiosInterceptors.interceptors.request.use (
    (config) => {
        const token = localStorage.getItem("access_token")
        if (token){
            config.headers.Authorization = `Bearer ${token}`;
        }    
        return config
    },
    (error) => {
        return Promise.reject(error)
    },
);

axiosInterceptors.interceptors.response.use (
    (response) => {
        return response
    },

    async (error) => {
        const originalRequest = error.config
        if (error.response?.status === 401 && !originalRequest._retry) {
            try {
                originalRequest._retry = true;
                const refresh = localStorage.getItem("refresh_token");
                if (!refresh) {
                    localStorage.clear();
                    window.location.href = "/";
                    return Promise.reject(error);
                }
                const res = await axios.post("http://localhost:8080/api/refresh", {
                    refresh_token: refresh,
                });

                localStorage.setItem("access_token", res.data.access_token);

                axiosInterceptors.defaults.headers.common['Authorization'] = `Bearer ${res.data.access_token}`;
                originalRequest.headers['Authorization'] = `Bearer ${res.data.access_token}`;
                return axiosInterceptors(originalRequest)
            } catch (error) {
                localStorage.clear();
                window.location.href = "/"
            }
        }
        return Promise.reject(error)
    }
)

export default axiosInterceptors;
