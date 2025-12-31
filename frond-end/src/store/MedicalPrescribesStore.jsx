import { get, set } from 'react-hook-form'
import axios from 'axios'
import { create } from 'zustand'
import authAxios from '../helper/authaxios'

export const useMedicalPrescribesStore = create((set,get) => ({
    medicalPrescribes: [],
    getMedicalPrescribes: async(recordid) => {
        try {
            const res = await authAxios().get(`/medicalprescribes/${recordid}`)
            set({medicalPrescribes: res.data})
        } catch (err) {
            console.log("Lỗi khi lấy dữ liệu",err)
        }
    },

    addMedicalPrescribes: async (selectedPrescribes, medicalRecordId) => {
        try {
            await authAxios().post(`/medicalprescribes`, selectedPrescribes);
            await get().getMedicalPrescribes(medicalRecordId);
        } catch (err) {
            console.error("Lỗi khi thêm dịch vụ:", err);
        }
    },

    deleteMedicalPrescribes: async (removePrescribes, medicalRecordId) => {
        try {
            await Promise.all(
               removePrescribes.map(id => authAxios().delete(`/medicalprescribes/${medicalRecordId}/${id}`)
            ))
            await get().getMedicalPrescribes(medicalRecordId);
        } catch (err) {
            console.error("Lỗi khi xóa dịch vụ:", err);
        }
    },

}))