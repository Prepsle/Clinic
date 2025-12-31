import { useEffect, useState } from "react";
import { useForm,Controller } from "react-hook-form";
import DatePicker,{ registerLocale }  from "react-datepicker";
import {parseISO, set} from "date-fns"
import Patient from "../../components/table/Patient";
import ListSers from "./List/ListSers";
import { usePatientStore } from "../../store/PatientStore";
import {userMedicalStore} from "../../store/MedicalRecordStore"
import {useMedicalServiceStore} from "../../store/MedicalServiceStore"
import KCBPatient from "../../components/table/KCBPatient";
import ModalPrescribes from "./prescribe/ModalPrescribes";

function Register() {
    const [SelectPatent,setSelectPatient] = useState(null)
    const [SelectRecord, setSelectRecord] = useState(null)
    const getPatientsById = usePatientStore((state) => state.getPatientsById)
    const changeRecord = userMedicalStore((state) => state.changeRecord)
    const deleteRecord = userMedicalStore((state) => state.deleteRecord)
    const medicalServices = useMedicalServiceStore((state) => state.medicalServices)
    const getMedicalServices = useMedicalServiceStore((state) => state.getMedicalServices)
    const getRecordByCode = userMedicalStore((state) => state.getRecordByCode)

    const {
        register,
        setValue,
        handleSubmit,
        watch,
        reset,
        control,
        formState: {errors}
    } = useForm ({
        defaultValues: {
            patients_id: "",
            medical_records_id: "",
            patients_name: "",
            patients_identify: "",
            medical_records_date: "",
            medical_records_mmHg: "",
            medical_records_h: "",
            medical_records_kg: "",
            medical_records_bpm: "",
            medical_records_code: "",
            medical_records_result: "",
        }
    })

    const formValues = watch();

    const handlerSelectPatients = async(patient) => {
        setSelectPatient(patient);
        setValue("patients_id", patient?.patients_id)
        setValue("patients_name",patient?.patients_name || "");
        setValue("patients_identify",patient?.patients_identify || "");
        setValue("medical_records_date", patient?.patients_datetime ? formatDateFE(patient.patients_datetime) : "");
        
        setValue("medical_records_mmHg", "");
        setValue("medical_records_h", "");
        setValue("medical_records_kg","");
        setValue("medical_records_bpm",  "");
        setValue("medical_records_code", "");
    }

    const handlerSelectRecord = async(records) => {
        setSelectRecord(records)
        setValue("patients_id",records?.patients.patients_id)
        setValue("patients_name",records?.patients.patients_name || "");
        setValue("patients_identify",records?.patients.patients_identify || "");
        setValue("medical_records_date",records?.medical_records_date ? formatDateFE(records?.medical_records_date) : "");
        setValue("medical_records_id", records.medical_records_id)
        
        setValue("medical_records_mmHg", records.medical_records_mmHg || "");
        setValue("medical_records_h", records.medical_records_h || "");
        setValue("medical_records_kg", records.medical_records_kg || "");
        setValue("medical_records_bpm",  records.medical_records_bpm || "");
        setValue("medical_records_code", records.medical_records_code || "");
        setValue("medical_records_result", records.medical_records_result || "");
    }

    const handleEnterRecordCode = async (e) => {
        if (e.key === "Enter") {
            e.preventDefault();
            const code = e.target.value?.trim();
            if (!code) return;

            try {
                const record = await getRecordByCode(code); 
                if (record) {
                    handlerSelectRecord(record);
                } else {
                    alert("Không tìm thấy hồ sơ với mã KCB này!");
                }
            } catch (error) {
                console.error(error);
                alert("Lỗi khi tìm hồ sơ: " + (error.response?.data?.message || error.message));
            }
        }
    };

    const handleEnterPatientCode = async (e) => {
        if (e.key === "Enter") {
            e.preventDefault();
            const code = e.target.value?.trim();
            if (!code) return;

            try {
                const patient = await getPatientsById(code); 
                if (patient) {
                    handlerSelectPatients(patient);
                } else {
                    alert("Không tìm thấy bệnh nhân này!");
                }
            } catch (error) {
                console.error(error);
                alert("Lỗi khi tìm bệnh nhân: " + (error.response?.data?.message || error.message));
            }
        }
    };

    useEffect(() => {
        if (SelectRecord?.medical_records_id) {
            getMedicalServices(SelectRecord.medical_records_id);
        }
    }, [SelectRecord]);

    const formatDateFE = (input) => {
        if (!input) return null;
        return parseISO(input)
    }

    const onSubmitRecords = async(data) => {
        try {
            const record = {
                ...data,
                medical_records_id: data.medical_records_id ? Number(data.medical_records_id) : undefined,
                patients_id: data.patients_id ? Number(data.patients_id) : undefined,
                medical_records_date: data.medical_records_date ? new Date(data.medical_records_date).toISOString() : null,
                medical_records_mmHg: data.medical_records_mmHg ? Number(data.medical_records_mmHg) : undefined,
                medical_records_h: data.medical_records_h ? Number(data.medical_records_h) : undefined,
                medical_records_kg: data.medical_records_kg ? Number(data.medical_records_kg) : undefined,
                medical_records_bpm: data.medical_records_bpm ? Number(data.medical_records_bpm) : undefined,
                medical_records_code: data.medical_records_code?.toString(),
                medical_records_result: data.medical_records_result?.toString(),
            }
            await changeRecord(record)
        } catch (error) {
            alert("Có lỗi xảy ra: " + (error.response?.data?.message || error.message))
        }
    }

    const onDeleteRecords = async() => {
        const id = formValues.medical_records_id;
        if (!id || id === 0) {
            alert("Không có hồ sơ khám bệnh để xóa");
            return;
        }

        if (!window.confirm("Bạn có chắc muốn xóa hồ sơ khám bệnh này?")) return;

        await deleteRecord(id);
        reset()
    }

    return (
        <>
        <div className="flex ">
                <div className="bg-neutral-100 mx-4 pr-6 rounded-2xl shadow-lg w-3/5 h-max flex flex-col justify-between">
                    <div className="mt-4 mx-4 font-semibold">
                        Đăng ký khám cận lâm sàn
                    </div>
                    <form className="mt-4 grid grid-cols-2 gap-4 min-w-screen" onSubmit={handleSubmit(onSubmitRecords)}>
                        <div className="flex mb-3">
                            <label className="mt-1 ml-4 w-24" htmlFor="Mã khám bênh:">Mã KCB:</label>
                            <div className="flex-1 flex flex-col">
                                <input className="ml-2 w-full p-1 pl-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" 
                                type="text"
                                name="medical_records_code"
                                {...register("medical_records_code")}
                                onKeyDown={handleEnterRecordCode}/>
                            </div>
                        </div>
                        <div className="flex mb-3">
                            <label className="mt-1 ml-4 w-24" htmlFor="Mã bệnh nhân:">Mã BN:</label>
                            <div className="flex-1 flex flex-col">
                                <input className="ml-2 w-full p-1 pl-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" 
                                type="text"
                                name="patients_id"
                                {...register("patients_id")}
                                onKeyDown={handleEnterPatientCode}/>
                            </div>
                        </div>
                        <div className="flex mb-3">
                            <label className="mt-1 ml-4 w-24" htmlFor="Tên bệnh nhân:">Tên BN:</label>
                            <div className="flex-1 flex flex-col">
                                <input className="ml-2 w-full p-1 pl-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" 
                                type="text"
                                name="patients_name"
                                {...register("patients_name")}/>
                            </div>
                        </div>
                        <div className="flex mb-3">
                            <label className="mt-1 ml-4 w-24" htmlFor="Số CCCD:">Số CCCD:</label>
                            <div className="flex-1 flex flex-col">
                                <input className="ml-2 w-full p-1 pl-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" 
                                type="text"
                                name="patients_identify"
                                {...register("patients_identify")}/>
                            </div>
                        </div>
                        <div className="flex mb-3">
                            <label className="mt-1 ml-4 w-24" htmlFor="Mã bệnh nhân:">Ngày khám:</label>
                            <div className="flex-1 flex flex-col">
                                <Controller
                                    control={control}
                                    name="medical_records_date"
                                    render={({ field }) => (
                                        <DatePicker
                                            className="ml-2 w-full p-1 pl-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                            type="text"
                                            selected={field.value}
                                            onChange={(date) => field.onChange(date)}
                                            locale="vi"
                                            timeInputLabel="Giờ:"
                                            dateFormat="dd/MM/yyyy HH:mm"
                                            showTimeInput
                                        />
                                    )}
                                />
                            </div>
                        </div>
                        <div className="col-span-full">
                            <hr className="border-t border-blue-600 -mt-2 mx-4"/>
                        </div>
                        {/* Khám lâm sàn */}
                        <div className="flex mb-3">
                            <label className="mt-1 ml-4 w-24" htmlFor="Huyết áp:">Huyết áp:</label>
                            <div className="flex-1 flex flex-col relative">
                                <input className="ml-2 w-full p-1 pl-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" 
                                type="text"
                                name="medical_records_mmHg"
                                {...register("medical_records_mmHg")}/>
                                <span className="absolute inset-y-0 right-2 flex items-center text-gray-500 text-sm pointer-events-none">
                                    mmHg
                                </span>
                            </div>
                        </div>
                        <div className="flex mb-3">
                            <label className="mt-1 ml-4 w-24" htmlFor="Chiều cao:">Chiều cao:</label>
                            <div className="flex-1 flex flex-col relative">
                                <input className="ml-2 w-full p-1 pl-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                type="text"
                                name="medical_records_h"
                                {...register("medical_records_h")}/>
                                <span className="absolute inset-y-0 right-2 flex items-center text-gray-500 text-sm pointer-events-none">
                                    cm
                                </span>
                            </div>
                        </div>
                        <div className="flex mb-3">
                            <label className="mt-1 ml-4 w-24" htmlFor="Cân nặng:">Cân nặng:</label>
                            <div className="flex-1 flex flex-col relative">
                                <input className="ml-2 w-full p-1 pl-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" 
                                type="text"
                                name="medical_records_kg"
                                {...register("medical_records_kg")}/>
                                <span className="absolute inset-y-0 right-2 flex items-center text-gray-500 text-sm pointer-events-none">
                                    kg
                                </span>
                            </div>
                        </div>
                        <div className="flex mb-3">
                            <label className="mt-1 ml-4 w-24" htmlFor="Mạch:">Nhịp tim:</label>
                            <div className="flex-1 flex flex-col relative">
                                <input className="ml-2 w-full p-1 pl-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                type="text"
                                name="medical_records_bpm"
                                {...register("medical_records_bpm")}/>
                                <span className="absolute inset-y-0 right-2 flex items-center text-gray-500 text-sm pointer-events-none">
                                    bpm
                                </span>
                            </div>
                        </div>
                        <div className="pb-4 col-span-full flex justify-end">
                            <button className="bg-blue-500 text-white w-20 text-sm rounded hover:bg-blue-600" type="submit">
                                Lưu
                            </button>

                            <button className="bg-red-500 text-white w-20 ml-4 py-[11px] text-sm rounded hover:bg-blue-600" type="button"
                                    onClick={onDeleteRecords}>
                                Xóa
                            </button>
                        </div>
                    </form>
                </div>
                <Patient onSelectPatient={handlerSelectPatients}/>
        </div> 
        <div className="bg-neutral-100 m-4 p-4 rounded-2xl shadow-lg flex gap-4 ">
            <div className="bg-neutral-100 w-1/3 h-max">
                <KCBPatient onSelectRecord={handlerSelectRecord}/>
            </div>
            <div className="w-2/3">
                <div className="h-52 overflow-y-auto
                    [&::-webkit-scrollbar]:w-2
                    [&::-webkit-scrollbar-track]:rounded-full
                    [&::-webkit-scrollbar-track]:bg-gray-100
                    [&::-webkit-scrollbar-thumb]:rounded-full
                    [&::-webkit-scrollbar-thumb]:bg-gray-300
                    dark:[&::-webkit-scrollbar-track]:bg-neutral-700
                    dark:[&::-webkit-scrollbar-thumb]:bg-neutral-500
                    rounded-lg border border-gray-300">
                    <table className="w-full border border-gray-300 rounded-lg">
                        <thead className="bg-blue-100 sticky top-0">
                            <tr>
                                <th className="border border-gray-300 px-3 py-2">Mã DV</th>
                                <th className="border border-gray-300 px-3 py-2">Tên dịch vụ</th>
                                <th className="border border-gray-300 px-3 py-2">Thành tiền</th>
                                <th className="border border-gray-300 px-3 py-2">Trạng thái</th>
                            </tr>
                        </thead>
                        <tbody>
                            {medicalServices && medicalServices.length > 0 ? (
                            medicalServices.map((item) => (
                                <tr key={item.medical_services_id}>
                                    <td className="border px-3 py-2">{item.services?.services_code}</td>
                                    <td className="border px-3 py-2">{item.services?.services_name}</td>
                                    <td className="border px-3 py-2">{item.services?.services_prices
                                        ? Number(item.services.services_prices).toLocaleString("vi-VN") + "đ"
                                        : "—"}
                                    </td>
                                    <td className="border px-3 py-2">{item.medical_services_status}</td>
                                </tr>
                                ))
                                ) : (
                                <tr>
                                    <td colSpan="4" className="h-full align-middle text-center text-muted py-3">
                                    Không có dịch vụ nào
                                    </td>
                                </tr>
                                )}
                        </tbody>
                    </table>
                </div>
                <div className="p-4 gap-4 flex justify-end">
                    <ListSers record={SelectRecord} services={medicalServices}/>
                    <button className="bg-blue-500 text-white w-24 text-sm rounded hover:bg-blue-600">
                        Lưu
                    </button>
                </div>
            </div>
        </div>
        <div className="bg-neutral-100 mx-4 pr-6 rounded-2xl shadow-lg h-max flex flex-col">
            <form className="mt-4" onSubmit={handleSubmit(onSubmitRecords)}>
                <div className="flex mb-3">
                    <label className="mt-1 ml-4 w-24" htmlFor="Kết quả:">Kết quả:</label>
                    <div className="flex-1 flex flex-col">
                        <textarea className="ml-2 w-full p-1 pl-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" 
                            type="text"
                            name="medical_records_code"
                            {...register("medical_records_result")}
                            rows={5}
                            placeholder="Nhập kết quả khám bệnh"/>
                    </div>
                </div>
                <div className="pb-4 col-span-full flex justify-end">
                    <div className="bg-blue-500 text-white w-28 text-sm rounded hover:bg-blue-600">
                        <ModalPrescribes records={SelectRecord}/>
                    </div>
                    <button className="bg-blue-500 text-white w-24 ml-4 text-sm rounded hover:bg-blue-600" type="submit">
                        Lưu
                    </button>
                </div>
            </form>
        </div>
        <div className="h-20"></div>
        </>
    );
}

export default Register;