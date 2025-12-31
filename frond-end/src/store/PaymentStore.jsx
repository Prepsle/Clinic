import { get, set } from 'react-hook-form'
import axios from 'axios'
import { create } from 'zustand'
import authAxios from '../helper/authaxios'

export const usePaymentStore = create((set,get) => ({
    payments: [],
    paymentsDetail: [],
    CreatePayments: async(payment) => {
        try {
            const res = await authAxios().post(`/payment`,payment)
            if (res.status === 201) {
                alert("Thanh toán thành công!");
            }

            return res.data;
        } catch (err) {
            if (err.response) {
            alert("Thanh toán thất bại: " + err.response.data.error);
            } else {
                alert("Không thể kết nối server!");
            }
        }
    },

    GetAll: async() => {
        try {
			const res = await authAxios().get(`/payment`);
			set({ payments: res.data });
		} catch(err) {
			console.log("Lỗi khi lấy hoá đơn", err);
		}
    },

    GetByRecords: async(id) => {
        try {
			const res = await authAxios().get(`/payment/${id}`)
            set({paymentsDetail: res.data})
			return res.data
        } catch (err) {
            console.log("Lỗi khi lấy dữ liệu",err)
			return null
        }
    },
}))