import React from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { jwtDecode } from "jwt-decode";
import { useUserStore } from "../../store/UserStore";

function Login() {
    const {
        register,
        handleSubmit,
        formState: { errors },
        setError,
        clearErrors,
        reset,
    } = useForm();
    const setUser = useUserStore((state) => state.setUser);
    const navigate = useNavigate();

    const onSubmit = async (data) => {
        clearErrors("apiError");
        try {
            const res = await axios.post("http://localhost:8080/api/login", {
                users_id: parseInt(data.users_id),
                users_password: data.users_password,
            });
            if (res.status === 200) {
                localStorage.setItem("access_token",res.data.access_token);
                localStorage.setItem("refresh_token",res.data.refresh_token);

                setUser(res.data.user);

                const decoded = jwtDecode(res.data.access_token);
                const role = decoded.role;
                if (role === "admin") {
                    navigate("/admin");
                } else {
                    navigate("/home");
                }
            }
        } catch (err) {
            const message =
                err.response && err.response.status === 401
                    ? "Sai tài khoản hoặc mật khẩu!"
                    : "Có lỗi trong quá trình đăng nhập vui lòng đăng nhập lại!";
                setError("apiError", { message });
                reset({ users_id: data.users_id, users_password: "" });
        }
    };

    return (
        <div className="container h-screen flex justify-center items-center">
        <div className="bg-white p-8 rounded-2xl shadow-lg w-96">
            <h1 className="text-2xl text-center mb-4">Đăng nhập</h1>

            {errors.apiError && (
            <p className="text-red-500 mb-2">{errors.apiError.message}</p>
            )}

            <form onSubmit={handleSubmit(onSubmit)}>
            <div className="mb-4">
                <label htmlFor="users_id">Tên đăng nhập:</label>
                <input
                id="users_id"
                className="mt-1 w-full p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                type="text"
                {...register("users_id", { required: "Tên đăng nhập bắt buộc" })}
                />
                {errors.users_id && (
                <p className="text-red-500 text-sm">{errors.users_id.message}</p>
                )}
            </div>

            <div className="mb-4">
                <label htmlFor="users_password">Mật khẩu:</label>
                <input
                id="users_password"
                className="mt-1 w-full p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                type="password"
                {...register("users_password", { required: "Mật khẩu bắt buộc" })}
                />
                {errors.users_password && (
                <p className="text-red-500 text-sm">{errors.users_password.message}</p>
                )}
            </div>

            <button
                className="w-full bg-blue-500 text-white py-3 rounded-lg hover:bg-blue-600 transition duration-200"
                type="submit"
            >
                Đăng nhập
            </button>
            </form>
        </div>
        </div>
    );
}

export default Login;
