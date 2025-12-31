import KCBPatient from "../../components/table/KCBPatient";
import Listmedicine from "../prescribe/Listmedicine"
import React,{useEffect, useState} from "react";
import { useForm } from "react-hook-form"
import { parseISO } from "date-fns";
import { useRef } from "react";
import { useReactToPrint } from "react-to-print";
import PrintPrescribes from "../printf/PrintPrescribes";
import { useMedicalPrescribesStore } from "../../store/MedicalPrescribesStore";

function Prescribes({records}) {
    const [SelectRecord, setSelectRecord] = useState(null)
    const medicalPrescribes = useMedicalPrescribesStore((state) => state.medicalPrescribes)
    const getMedicalPrescribes = useMedicalPrescribesStore((state) => state.getMedicalPrescribes)

    const {
        register,
        handleSubmit,
        watch,
        setValue,
        formState: { errors },
    } = useForm({
        defaultValues: {
            patients_id: "",
            medical_records_id: "",
            patients_name: "",
            patients_identify: "",
            patients_gender: "",
            patients_phone: "",
            patients_bird: "",
            medical_records_date: "",
            medical_records_code: "",
        }
    })

    const formatDateFE = (input) => {
        if (!input) return null;
            return parseISO(input)
    }

    useEffect(() => {
        if (records) {
            setSelectRecord(records);
            fillFormFromRecord(records);
        }
    }, [records]);

    const handlerSelectRecord = (record) => {
        setSelectRecord(record);
        fillFormFromRecord(record);
    };

    const fillFormFromRecord = (r) => {
        if (!r) return;
        setValue("patients_id", r?.patients?.patients_id || "");
        setValue("patients_name", r?.patients?.patients_name || "");
        setValue("patients_identify", r?.patients?.patients_identify || "");
        setValue("patients_gender", r?.patients?.patients_gender || "");
        setValue("patients_bird", r?.patients?.patients_bird || "");
        setValue("patients_phone", r?.patients?.patients_phone || "");
        setValue("medical_records_id", r?.medical_records_id || "");
        setValue("medical_records_code", r?.medical_records_code || "");
        setValue("medical_records_date",r?.medical_records_date ? formatDateFE(r?.medical_records_date) : "");
    };

    useEffect(() => {
        if (SelectRecord?.medical_records_id) {
            getMedicalPrescribes(SelectRecord.medical_records_id);
        }
    }, [SelectRecord]);

    const printRef = useRef(null);
    const handlePrintPrescribes = useReactToPrint({
        contentRef: printRef,
        documentTitle: "Đơn thuốc",
    });

    return (
        <>
            <div className="flex">
                <div className="bg-neutral-100 mx-4 rounded-2xl shadow-lg w-full h-max flex flex-col justify-between">
                    <div className="mt-4 mx-4 font-semibold">
                        Kê đơn thuốc
                    </div>
                    <form className="grid grid-cols-3 gap-4 my-3">
                        <div className="flex mb-3">
                            <label className="mt-1 ml-4 w-32" htmlFor="Mã khám bênh:">Mã KCB:</label>
                            <div className="flex-1 flex flex-col">
                                <input className="ml-2 w-full p-1 pl-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" 
                                type="text"
                                name="medical_records_code"
                                {...register("medical_records_code")}
                                disabled/>
                            </div>
                        </div>
                        <div className="flex mb-3">
                            <label className="mt-1 ml-4 w-32" htmlFor="Mã bệnh nhân:">Mã BN:</label>
                            <div className="flex-1 flex flex-col">
                                <input className="ml-2 w-full p-1 pl-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" 
                                type="text"
                                name="patients_id"
                                {...register("patients_id")}
                                disabled/>
                            </div>
                        </div>
                        <div className="flex mb-3">
                            <label className="mt-1 ml-4 w-32">Tên bệnh nhân:</label>
                            <div className="flex-1 flex flex-col">
                                <input className="ml-2 w-full p-1 pl-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" 
                                type="text"
                                name="patients_name"
                                {...register("patients_name")}
                                />
                            </div>
                        </div>
                        <div className="flex mb-3">
                            <label className="mt-1 ml-4 w-32">Giới tính:</label>
                           <div className="flex-1 flex flex-col">
                                <input className="ml-2 w-full p-1 pl-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" 
                                type="text"
                                name="patients_gender"
                                {...register("patients_gender")}
                                />
                            </div>
                        </div>
                        <div className="flex mb-3">
                            <label className="mt-1 ml-4 w-32">CCCD:</label>
                           <div className="flex-1 flex flex-col">
                                <input className="ml-2 w-full p-1 pl-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" 
                                type="text"
                                name="patients_identify"
                                {...register("patients_identify")}/>
                            </div>
                        </div>
                        <div className="flex mb-3">
                            <label className="mt-1 ml-4 w-32" htmlFor="Ngày sinh:">Ngày sinh:</label>
                           <div className="flex-1 flex flex-col">
                                <input className="ml-2 w-full p-1 pl-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" 
                                type="text"
                                name="patients_bird"
                                {...register("patients_bird")}
                                />
                            </div>
                        </div>
                        <div className="flex mb-3">
                            <label className="mt-1 ml-4 w-32" htmlFor="Điện thoại:">Điện thoại:</label>
                           <div className="flex-1 flex flex-col">
                                <input className="ml-2 w-full p-1 pl-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" 
                                type="text"
                                name="patients_phone"
                                {...register("patients_phone")}
                                />
                            </div>
                        </div>
                        {/* <div className="flex mb-3">
                            <label className="mt-1 ml-4 w-32">Ngày phát:</label>
                           <div className="flex-1 flex flex-col">
                                <input className="ml-2 w-full p-1 pl-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" 
                                type="text"
                                name=""
                                //{...register("")}
                                />
                            </div>
                        </div> */}
                    </form>
                </div>
            </div>
            <div className="bg-neutral-100 m-4 p-4 rounded-2xl shadow-lg flex gap-4">
                <div className="bg-neutral-100 w-1/4 h-96">
                    <KCBPatient onSelectRecord={handlerSelectRecord}/>
                </div>
                <div className="w-3/4 h-96">
                    <div className="h-80 overflow-y-auto
                        [&::-webkit-scrollbar]:w-2
                        [&::-webkit-scrollbar-track]:rounded-full
                        [&::-webkit-scrollbar-track]:bg-gray-100
                        [&::-webkit-scrollbar-thumb]:rounded-full
                        [&::-webkit-scrollbar-thumb]:bg-gray-300
                        dark:[&::-webkit-scrollbar-track]:bg-neutral-700
                        dark:[&::-webkit-scrollbar-thumb]:bg-neutral-500
                        rounded-lg border border-gray-300">
                        <table className="table-fixed border-collapse border border-gray-400 w-full text-left">
                            <thead className="bg-blue-100 sticky top-0 z-10">
                                <tr className="text-center">
                                    <th className="border border-gray-300 px-2 py-1 min-w-[40px]">Mã thuốc</th>
                                    <th className="border border-gray-300 px-2 py-1 min-w-[250px]">Tên thuốc</th>
                                    <th className="border border-gray-300 px-2 py-1 min-w-[80px]">Số lượng</th>
                                    <th className="border border-gray-300 px-2 py-1 min-w-[120px]">Đơn giá</th>
                                    <th className="border border-gray-300 px-2 py-1 min-w-[120px]">Thành tiền</th>
                                    <th className="border border-gray-300 px-2 py-1 min-w-[900px]">Liều dùng</th>
                                    <th className="border border-gray-300 px-2 py-1 min-w-[900px]">Trạng thái</th>
                                </tr>
                            </thead>
                            <tbody>
                                {medicalPrescribes && medicalPrescribes.length > 0 ? (
                                    medicalPrescribes.map((item) => (
                                    <tr key={item.medical_prescribes_id}>
                                        <td className="border px-3 py-2 text-center">{item.prescribes?.prescribes_code}</td>
                                        <td className="border px-3 py-2">{item.prescribes?.prescribes_name}</td>
                                        <td className="border px-3 py-2 text-center">{item.medical_prescribes_quantity}</td>
                                        <td className="border px-3 py-2">{item.prescribes?.prescribes_princes
                                            ? Number(item.prescribes?.prescribes_princes).toLocaleString("vi-VN") + "đ"
                                            : ""}
                                        </td>
                                        <td className="border px-3 py-2">
                                            {item.prescribes?.prescribes_princes && item.medical_prescribes_quantity
                                                ? (Number(item.prescribes.prescribes_princes) * item.medical_prescribes_quantity).toLocaleString("vi-VN") + "đ"
                                                : ""}
                                        </td>
                                        <td className="border px-3 py-2">{item.prescribes?.prescribes_dosage}</td>
                                        <td className="border px-3 py-2 text-center">{item.medical_prescribes_status}</td>
                                    </tr>
                                    ))
                                    ) : (
                                    <tr>
                                        <td colSpan="6" className="h-full align-middle text-center text-muted py-3">
                                        Không có thuốc nào được kê
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                    <div className="p-4 gap-3 flex justify-end">
                        <button
                            onClick={handlePrintPrescribes}
                            className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
                            disabled={!SelectRecord}
                        >
                            In đơn thuốc
                        </button>
                        <Listmedicine records={SelectRecord} prescribes={medicalPrescribes}/>
                    </div>
                </div>
            </div>
            <div style={{ display: "none" }}>
                <PrintPrescribes
                    ref={printRef}
                    record={SelectRecord}
                    prescribes={medicalPrescribes}
                />
            </div>
            <div className="h-5"></div>
        </>
    );
}

export default Prescribes;