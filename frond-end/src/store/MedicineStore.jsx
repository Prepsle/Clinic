import { create } from "zustand";
import authAxios from '../helper/authaxios';

export const useMedicineStore = create((set,get) => ({
    Medicines: [],
    Bunker:[],
    getAll: async() => {
        try {
            const res = await authAxios().get(`/prescribes`)
            set({Medicines: res.data})
        } catch (err) {
            console.log("Lỗi khi lấy dữ liệu",err)
        }
    },

    getBunker: async() => {
        try {
            const res = await authAxios().get("bunkers"); 
            set({Bunker: res.data})
        } catch (err) {
            console.log("Lỗi khi lấy dữ liệu",err)
        }
    },

    createBunker: async(bunker) => {
        try {
            await authAxios().post(`/bunkers`,bunker)
            alert("Lưu thành công")
            await get().getBunker()
        } catch (err) {
            console.log("Lỗi khi thêm dữ liệu",err)
        }
    },

    deleteBunker: async(id) => {
        try {
            await authAxios().delete(`/bunkers/${id}`)
            alert("Xóa thành công");
			await get().getBunker();
        } catch (error) {
            alert("Có lỗi xảy ra: " + (error.response?.data?.message || error.message));
        }
    },

    updateBunker: async(id, data) => {
        try {
            await authAxios().put(`/bunkers/${id}`, data);
            get().getBunker();
            alert("Cập nhật thành công!");
        } catch (err) {
            console.error(err);
        }
    },
}))