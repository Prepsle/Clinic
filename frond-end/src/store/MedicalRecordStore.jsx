import { create } from "zustand";
import axios from "axios";
import { get, set } from "react-hook-form";
import authAxios from "../helper/authaxios";

export const userMedicalStore = create((set,get) => ({
    medicalRecords: [],
	recordsunpaid: [],
	medicalRecordsDetail: null,
    getRecords: async() => {
        try {
			const res = await authAxios().get(`/records`)
            set({medicalRecords: res.data})
        } catch (err) {
            console.log("Lỗi khi lấy dữ liệu",err)
        }
    },

	getRecordByCode: async(id) => {
        try {
			const res = await authAxios().get(`/records/${id}`)
            set({medicalRecordsDetail: res.data})
			return res.data
        } catch (err) {
            console.log("Lỗi khi lấy dữ liệu",err)
			return null
        }
    },

	gettUnpaoidRecords: async() => {
		try {
			const res = await authAxios().get(`/records/unpaid`)
			set({recordsunpaid: res.data})
			return res.data
		} catch (err) {
			console.log("Lỗi khi lấy dữ liệu",err)
		}
	},
    //create,update record
	changeRecord: async(Record) => {
		try {
			if (Record.medical_records_code) {
				await authAxios().put(`/records/${Record.medical_records_code}`, Record)
				alert("Sửa thành công")
			} else {
				delete Record.medical_records_id
				await authAxios().post(`/records`,Record)
				alert("Lưu thành công")
			}
			await get().getRecords();
		} catch (error) {
			if (error.response && error.response.data && error.response.data.error) {
				alert(error.response.data.error);
			} else {
				alert("Lỗi khi thao tác với bệnh nhân");
			}
		}
	},

	//delete records
	deleteRecord: async(id) => {
		try {
			await authAxios().delete(`/records/${id}`)
			alert("Xóa thành công")
			await get().getRecords();
		} catch (error) {
			alert("Có lỗi xảy ra: " + (error.response?.data?.message || error.message));
		}
	}
}))