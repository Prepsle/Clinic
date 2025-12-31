import { create } from 'zustand';
import axios from "axios";
import authAxios from '../helper/authaxios';
import { data } from 'react-router-dom';

export const usePatientStore = create((set,get) => ({
	//get all patients
	patients: [],
	patientsDetail: null,
	patientsByDate: [],
	getPatients: async () => {
		try {
			const res = await authAxios().get(`/patients`);
			set({ patients: res.data });
		} catch(err) {
			console.log("Lỗi khi lấy bệnh nhân", err);
		}
	},
	getPatientsById: async(id) => {
        try {
			const res = await authAxios().get(`/patients/${id}`)
            set({patientsDetail: res.data})
			return res.data
        } catch (err) {
            console.log("Lỗi khi lấy dữ liệu",err)
			return null
        }
    },
	getPatientsByDate: async(date) => {
		try {
			const res = await authAxios().get(`/patients/date/${date}`);
			set({ patientsByDate: res.data || [] });
			return res.data;
		} catch (err) {
			console.log("Lỗi khi lấy dữ liệu theo ngày", err);
			return [];
		}
	},
	//create,update patient
	changePatient: async(Patient) => {
		try {
			if (Patient.patients_id) {
				await authAxios().put(`/patients/${Patient.patients_id}`, Patient)
				alert("Sửa thành công")
			} else {
				delete Patient.patients_id
				await authAxios().post(`/patients`, Patient)
				alert("Lưu thành công")
			}
			await get().getPatients();
			const today = new Date().toISOString().split("T")[0];
        	await get().getPatientsByDate(today);
		} catch (error) {
			if (error.response && error.response.data && error.response.data.error) {
				alert(error.response.data.error);
			} else {
				alert("Lỗi khi thao tác với bệnh nhân");
			}
		}
	},
	//delete patient
	deletePatient: async(id) => {
		try {
            await authAxios().delete(`/patients/${id}`)
            alert("Xóa thành công");
			await get().getPatients();
        } catch (error) {
            alert("Có lỗi xảy ra: " + (error.response?.data?.message || error.message));
        }
	},
	//get nation,province,nationality
	Province: [],
	Nation: [],
	Nationality: [],
	getPNN: async () => {
		try {
			const [resProvince, resNation, resNationality] = await Promise.all([
				authAxios().get(`/provinces`),
				authAxios().get(`/nations`),
				authAxios().get(`/nationalities`)
			]);

			set({
			Province: resProvince.data || [],
			Nation: resNation.data || [],
			Nationality: resNationality.data || []
			});
		} catch (err) {
			console.error("Lỗi khi lấy PNN:", err);
			set({ Province: [], Nation: [], Nationality: [] });
		}
	},
	count: [],
	getCountPatients: async () => {
		try {
			const res = await authAxios().get(`/patients/getcount`);
			set({ count: res.data });
		} catch(err) {
			console.log("Lỗi khi lấy bệnh nhân", err);
		}
	},
}))