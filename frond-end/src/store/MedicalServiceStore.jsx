import { create } from "zustand";
import axios from "axios";
import { get, set } from "react-hook-form";
import authAxios from "../helper/authaxios";

export const useMedicalServiceStore = create((set,get) => ({
    medicalServices: [],
    getMedicalServices: async(recordid) => {
        try {
            const res = await authAxios().get(`/medicalservices/${recordid}`)
            set({medicalServices: res.data})
        } catch (err) {
            console.log("Lỗi khi lấy dữ liệu",err)
        }
    },

    addMedicalServices: async (addServices, allServices, targetKeys, medicalRecordId) => {
        if (addServices.length === 0) return;

        try {
            const selectedServices = allServices
                .filter((item) => targetKeys.includes(item.services_id))
                .map((item) => ({
                medical_records_id: medicalRecordId,
                services_id: item.services_id,
                medical_services_princes: item.services_prices,
                medical_services_status: "Chưa thực hiện",
            }));

            await authAxios().post(`/medicalservices`, selectedServices);

            await get().getMedicalServices(medicalRecordId);
        } catch (err) {
            console.error("Lỗi khi thêm dịch vụ:", err);
        }
    },

    deleteMedicalServices: async (removeServices, medicalRecordId) => {
        if (removeServices.length === 0) return;

        try {
            await Promise.all(
                removeServices.map(id => authAxios().delete(`/medicalservices/${medicalRecordId}/${id}`))
            );
            await get().getMedicalServices(medicalRecordId);
        } catch (err) {
            console.error("Lỗi khi xóa dịch vụ:", err);
        }
    },
}))