import { create } from "zustand";
import authAxios from '../helper/authaxios';

export const usePrescribesStore = create((set,get) => ({
    Prescribes: [],
    getAll: async() => {      
        try {
            const res = await authAxios().get(`/prescribes`)
            set({Prescribes: res.data})
        } catch (err) {
            console.log("Lỗi khi lấy dữ liệu",err)
        }  
    },

    create: async(prescribe) => {
        try {
            await authAxios().post(`/prescribes`, prescribe)
            alert("Lưu thành công")
            await get().getAll()
        } catch (err) {
            console.log("Lỗi khi thêm dữ liệu",err)
        }   
    },

    update: async(id, prescribe) => {
        try {
            await authAxios().put(`/prescribes/${id}`, prescribe)
            alert("Cập nhật thành công")
            await get().getAll()
        } catch (err) {
            console.log("Lỗi khi cập nhật dữ liệu",err)
        }   
    },

    delete: async(id) => {
        try {
            await authAxios().delete(`/prescribes/${id}`)
            alert("Xóa thành công")
            await get().getAll()
        } catch (err) {
            console.log("Lỗi khi xóa dữ liệu",err)
        }  
    },
}))