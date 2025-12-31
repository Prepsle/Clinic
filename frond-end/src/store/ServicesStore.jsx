import { get, set } from 'react-hook-form'
import axios from 'axios'
import { create } from 'zustand'
import authAxios from '../helper/authaxios'

export const useServicesStore = create((set,get) => ({
    services: [],
    getServices: async () => {
        try {
            const res = await authAxios().get(`/services`);
            set({ services: res.data });
        } catch(err) {
            console.log("Lỗi khi lấy dịch vụ", err);
        }  
    },
    
    createService: async(service) => {
        try {
            await authAxios().post(`/services`,service) 
            alert("Lưu thành công")
            await get().getServices()
        } catch (err) {
            console.log("Lỗi khi thêm dữ liệu",err)
        }  
    },

    updateService: async(id, data) => { 
        try {
            await authAxios().put(`/services/${id}`, data);
            get().getServices();
            alert("Cập nhật thành công!");
        } catch (err) {
            console.error(err);
        }  
    },

    deleteService: async(id) => {  
        try {
            await authAxios().delete(`/services/${id}`)
            alert("Xóa thành công");
            await get().getServices();
        } catch (error) {
            alert("Có lỗi xảy ra: " + (error.response?.data?.message || error.message));
        }   
    },
}))