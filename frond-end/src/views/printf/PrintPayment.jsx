import React, { forwardRef } from "react";
import { format } from "date-fns";
import { vi } from "date-fns/locale";

const PrintPayment = forwardRef(({
    record,
    services,
    prescribes,
    totalPayment,
    payments,
}, ref) => {

    return (
        <div ref={ref} className="receipt-a4 text-sm">
            <div className="text-center">
                <h1 className="font-bold text-xl uppercase">
                    PHIẾU THANH TOÁN KHÁM BỆNH
                </h1>
                <p className="font-semibold">Phòng khám</p>
                <p>Địa chỉ: Khối Mỹ Thượng, Phường Vinh Lộc | ĐT: 0969445152</p>
            </div>

            <hr className="my-4" />

            <div className="grid grid-cols-2 gap-4">
                <p>Mã KCB: <b>{record?.medicalrecords?.medical_records_code}</b></p>
                <p>Ngày thanh toán: {payments
                ? format(new Date(payments), "dd/MM/yyyy HH:mm", { locale: vi })
                : ""}</p>
                <p>Họ tên BN: <b>{record?.medicalrecords?.patients?.patients_name}</b></p>
                <p>CCCD: {record?.medicalrecords?.patients?.patients_identify}</p>
            </div>

            <hr className="my-4" />

            <h3 className="font-semibold mb-2">I. Dịch vụ khám</h3>
            <table className="w-full border-collapse border">
                <thead>
                    <tr>
                        <th className="border p-2">STT</th>
                        <th className="border p-2">Tên dịch vụ</th>
                        <th className="border p-2 text-right">Giá</th>
                    </tr>
                </thead>
                <tbody>
                    {services?.map((s, i) => (
                        <tr key={i}>
                            <td className="border p-2 text-center">{i + 1}</td>
                            <td className="border p-2">{s.services_name}</td>
                            <td className="border p-2 text-right">{s.services_prices}</td>
                        </tr>
                    ))}
                </tbody>
            </table>

            <h3 className="font-semibold mt-6 mb-2">II. Thuốc điều trị</h3>
            <table className="w-full border-collapse border">
                <thead>
                    <tr>
                        <th className="border p-2">STT</th>
                        <th className="border p-2">Tên thuốc</th>
                        <th className="border p-2 text-center">SL</th>
                        <th className="border p-2 text-right">Đơn giá</th>
                        <th className="border p-2 text-right">Thành tiền</th>
                    </tr>
                </thead>
                <tbody>
                    {prescribes?.map((p, i) => (
                        <tr key={i}>
                            <td className="border p-2 text-center">{i + 1}</td>
                            <td className="border p-2">{p.Prescribes_name}</td>
                            <td className="border p-2 text-center">{p.medical_prescribes_quantity}</td>
                            <td className="border p-2 text-right">{p.medical_prescribes_princes}</td>
                            <td className="border p-2 text-right">{p.total_pre}</td>
                        </tr>
                    ))}
                </tbody>
            </table>

            <div className="flex justify-end mt-4 text-base font-bold">
                Tổng tiền: {totalPayment.toLocaleString("vi-VN")} VNĐ
            </div>

            <div className="grid grid-cols-2 mt-10 text-center">
                <div>
                    <p>Người nộp tiền</p>
                    <p className="mt-16">(Ký, ghi rõ họ tên)</p>
                </div>
                <div>
                    <p>Thu ngân</p>
                    <p className="mt-16">(Ký, ghi rõ họ tên)</p>
                </div>
            </div>
        </div>
    );
});

export default PrintPayment;
