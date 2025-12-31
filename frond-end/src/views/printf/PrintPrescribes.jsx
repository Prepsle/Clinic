import React, { forwardRef } from "react";
import { format } from "date-fns";
import { vi } from "date-fns/locale";

const PrintPrescribes = forwardRef(({ record, prescribes }, ref) => {
  return (
    <div ref={ref} className="p-6 text-sm leading-6">
      {/* HEADER */}
      <div className="text-center">
        <h1 className="font-bold text-xl uppercase">
          ĐƠN THUỐC
        </h1>
        <p className="font-semibold">Phòng khám</p>
        <p>Địa chỉ: Khối Mỹ Thượng, Phường Vinh Lộc | ĐT: 0969445152</p>
      </div>

      <hr className="my-4" />

      {/* THÔNG TIN BỆNH NHÂN */}
      <div className="grid grid-cols-2 gap-2">
        <p>Họ tên BN: <b>{record?.patients?.patients_name}</b></p>
        <p>Giới tính: {record?.patients?.patients_gender}</p>
        <p>Ngày sinh: {record?.patients?.patients_bird}</p>
        <p>CCCD: {record?.patients?.patients_identify}</p>
        <p>Mã KCB: <b>{record?.medical_records_code}</b></p>
        <p>Ngày kê đơn: {format(new Date(), "dd/MM/yyyy", { locale: vi })}</p>
      </div>

      <hr className="my-4" />

      {/* BẢNG THUỐC */}
      <table className="w-full border-collapse border">
        <thead>
          <tr className="text-center">
            <th className="border p-2">STT</th>
            <th className="border p-2">Tên thuốc</th>
            <th className="border p-2">SL</th>
            <th className="border p-2">Đơn giá</th>
            <th className="border p-2">Thành tiền</th>
            <th className="border p-2">Liều dùng</th>
          </tr>
        </thead>
        <tbody>
          {prescribes?.length > 0 ? (
            prescribes.map((item, index) => (
              <tr key={item.medical_prescribes_id}>
                <td className="border p-2 text-center">{index + 1}</td>
                <td className="border p-2">{item.prescribes?.prescribes_name}</td>
                <td className="border p-2 text-center">{item.medical_prescribes_quantity}</td>
                <td className="border p-2">{item.prescribes?.prescribes_princes
                                            ? Number(item.prescribes?.prescribes_princes).toLocaleString("vi-VN")
                                            : ""}</td>
                <td className="border p-2 text-center">{item.prescribes?.prescribes_princes && item.medical_prescribes_quantity
                                                ? (Number(item.prescribes.prescribes_princes) * item.medical_prescribes_quantity).toLocaleString("vi-VN")
                                                : ""}</td>
                <td className="border p-2">{item.prescribes?.prescribes_dosage}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="4" className="text-center p-4">
                Không có thuốc
              </td>
            </tr>
          )}
        </tbody>
      </table>

      {/* CHỮ KÝ */}
      <div className="grid grid-cols-2 mt-10 text-center">
        <div>
          <p>Bác sĩ điều trị</p>
          <p className="mt-16">(Ký, ghi rõ họ tên)</p>
        </div>
        <div>
          <p>Bệnh nhân</p>
          <p className="mt-16">(Ký, ghi rõ họ tên)</p>
        </div>
      </div>
    </div>
  );
});

export default PrintPrescribes;
