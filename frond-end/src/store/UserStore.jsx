import { get, set } from 'react-hook-form'
import axios from 'axios'
import { create } from 'zustand'
import authAxios from '../helper/authaxios'

export const useUserStore = create((set,get) => ({
    users: [],
    getUsers: async () => {
		try {
			const res = await authAxios().get(`/users`);
			set({ users: res.data });
		} catch(err) {
			console.log("Lỗi khi lấy bệnh nhân", err);
		}
	},

	createUser: async(user) => {
        try {
            await authAxios().post(`/users`,user)
            alert("Lưu thành công")
            await get().getUsers()
        } catch (err) {
            console.log("Lỗi khi thêm dữ liệu",err)
        }
    },

	updateUser: async(id, data) => {
        try {
            await authAxios().put(`/users/${id}`, data);
            get().getUsers();
            alert("Cập nhật thành công!");
        } catch (err) {
            console.error(err);
        }
    },
	
	deleteUser: async(id) => {
		try {
            await authAxios().delete(`/users/${id}`)
            alert("Xóa thành công");
			await get().getUsers();
        } catch (error) {
            alert("Có lỗi xảy ra: " + (error.response?.data?.message || error.message));
        }
	},

    user: null,
    setUser: (user) => set({ user }),
}))