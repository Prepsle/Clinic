import React,{useEffect, useState} from "react";
import axios from "axios";
import { useForm,Controller } from "react-hook-form"
import {yupResolver} from "@hookform/resolvers/yup"
import * as yup from "yup"
import DatePicker,{ registerLocale }  from "react-datepicker";
import vi from "date-fns/locale/vi";
registerLocale("vi", vi);
import Patient from "../../components/table/Patient";
import { usePatientStore } from "../../store/PatientStore";
import "react-datepicker/dist/react-datepicker.css";
import { parse, format, parseISO } from "date-fns";
import authAxios from "../../helper/authaxios";


const schema = yup
    .object({
        patients_datetime: yup.date().nullable().notRequired(),
        patients_name: yup.string().required("Vui lòng nhập tên bệnh nhân").matches(/^[\p{L}\s]+$/u, "Tên bệnh nhân không chính xác"),
        patients_gender: yup.string().required("Vui lòng nhập giới tính"),
        patients_identify: yup.string().required("Vui lòng nhập số CCCD").matches(/^\d+$/, "Số CCCD chỉ được chứa số"),
        patients_bird: yup.string().required("Vui lòng nhập ngày sinh").matches(/^(0[1-9]|[12][0-9]|3[01])\/(0[1-9]|1[0-2])\/\d{4}$/,
                                                                                "Định dạng không hợp lệ (dd/MM/yyyy)"),
        patients_phone: yup.string().required("Vui lòng nhập số điện thoại").matches(/^\d+$/, "Số điện thoại không đúng"),
        nation_id: yup.number().required("Vui lòng chọn dân tộc").typeError("Vui lòng chọn dân tộc"),
    })

function Content() {

    const [SelectPatent,setSelectPatient] = useState(null);
    const [Ward,setWard] = useState([])
    const [selectedProvince, setSelectedProvince] = useState(""); 
    const [selectedWard, setSelectedWard] = useState("");  
    const Province = usePatientStore((state) => state.Province)
    const Nation = usePatientStore((state) => state.Nation)
    const Nationality = usePatientStore((state) => state.Nationality)
    const getPNN = usePatientStore((state) => state.getPNN)
    const getPatientsById = usePatientStore((state) => state.getPatientsById)
    const changePatient = usePatientStore((state) => state.changePatient)
    const deletePatient = usePatientStore((state) => state.deletePatient)

    const handleProvinceChange = async (provinceId) => {
        setSelectedProvince(provinceId);
        setSelectedWard("");
        setValue("ward_id", "");

        await loadFormProvince(provinceId);
    };

    const {
        register,
        handleSubmit,
        setValue,
        watch,
        reset,
        control,
        formState: {errors}
    } = useForm({
        resolver: yupResolver(schema),
        defaultValues: {
            patients_id: "",
            patients_datetime: new Date(),
            patients_number: "",
            patients_name: "",
            patients_gender: "",
            patients_identify: "",
            patients_bird: "",
            patients_phone: "",
            patients_job: "",
            patients_workplace: "",
            patients_fromto: "",
            nation_id: "",
            ward_id: 0,
            nationality_id: 1,
        }
    })

    const formValues = watch();

    useEffect(() => {
        getPNN()
    },[])

    const loadFormProvince = async(provinceId) => {
        if (!provinceId) {
            setWard([]);
            return;
        }
        try {
            const res = await authAxios().get(`http://localhost:8080/api/provinces/${provinceId}`);
            setWard(res.data[0].wards);
        } catch (err) {
            console.error("Lỗi load wards:", err);
            setWard([]);
        }
    }

    const handleSelectPatient = async (patient) => {
        setSelectPatient(patient);
        const provinceId = patient.ward.province.province_id || "";
        const wardId = patient.ward_id || "";

        setValue("patients_id", patient.patients_id || "");
        setValue("patients_datetime", patient.patients_datetime ? formatDateFE(patient.patients_datetime) : "");
        setValue("patients_number", patient.patients_number || "");
        setValue("patients_name", patient.patients_name || "");
        setValue("patients_gender", patient.patients_gender || "");
        setValue("patients_identify", patient.patients_identify || "");
        setValue("patients_bird", patient.patients_bird || "");
        setValue("patients_phone", patient.patients_phone || "");
        setValue("patients_job",patient.patients_job || "");
        setValue("patients_workplace", patient.patients_workplace || "");
        setValue("patients_fromto", patient.patients_fromto || "");
        setValue("nation_id", patient.nation_id || "");
        setValue("ward_id", wardId);
        setValue("nationality_id", patient.nationality_id || "");

        setSelectedProvince(provinceId);
        await loadFormProvince(provinceId);
        setSelectedWard(wardId);
    };

    const formatDateFE = (input) => {
        if (!input) return null;
        return parseISO(input);
    };

    const onSubmitPatient = async(data) => {
        try {
            const Patient = {
                ...data,
                patients_id: data.patients_id ? Number(data.patients_id) : undefined,
                patients_phone: data.patients_phone?.toString().trim(),
                patients_identify: data.patients_identify?.toString().trim(),
                nation_id: data.nation_id ? Number(data.nation_id) : undefined,
                nationality_id: data.nationality_id ? Number(data.nationality_id) : undefined,
                ward_id: data.ward_id ? Number(data.ward_id) : undefined,
                patients_fromto: data.patients_fromto ? Number(data.patients_fromto) : undefined,
                patients_name: data.patients_name ?.toString().trim(),
                patients_gender: data.patients_gender ?.toString().trim(),
                patients_job: data.patients_job ?.toString().trim(),
                patients_workplace: data.patients_workplace ?.toString().trim(),
                patients_datetime: data.patients_datetime ? new Date(data.patients_datetime).toISOString().trim() : null,
                patients_bird: data.patients_bird ?.toString().trim(),
            };

            await changePatient(Patient);

        } catch (error) {
            alert("Có lỗi xảy ra: " + (error.response?.data?.message || error.message));
        }
    }

    const handleEnterPatientCode = async (e) => {
        if (e.key === "Enter") {
            e.preventDefault();
            const code = e.target.value?.trim();
            if (!code) return;

            try {
                const patient = await getPatientsById(code); 
                if (patient) {
                    handleSelectPatient(patient);
                } else {
                    alert("Không tìm thấy bệnh nhân này!");
                }
            } catch (error) {
                console.error(error);
                alert("Lỗi khi tìm bệnh nhân: " + (error.response?.data?.message || error.message));
            }
        }
    };

    const onDeletePatient = async() => {
        const id = formValues.patients_id;
        if (!id) {
            alert("Không có bệnh nhân để xóa");
            return;
        }

        if (!window.confirm("Bạn có chắc muốn xóa bệnh nhân này?")) return;

        await deletePatient(id);
        reset()
    };

    return (
        <>
            <div className="flex min-h-screen">
                <div className="bg-neutral-100 mx-4 rounded-2xl shadow-lg w-3/5 h-max flex flex-col justify-between">
                    <form className="mt-4 mr-4 grid grid-cols-2 gap-3 min-w-screen" onSubmit={handleSubmit(onSubmitPatient)}>
                            <div className="flex mb-3">
                                <label className="mt-1 ml-4 w-32" htmlFor="Mã Bệnh Nhân:">Mã BN:</label>
                                <div className="flex-1 flex flex-col">
                                    <input className="w-full p-1 pl-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    name="patients_id"
                                    type="text"
                                    {...register("patients_id")}
                                    onKeyDown={handleEnterPatientCode}/>
                                </div>
                            </div>
                            <div className="flex mb-3">
                                <label className="mt-1 ml-4 w-32" htmlFor="Ngày đăng ký:">Ngày đăng ký:</label>
                                <div className="flex-1 flex flex-col">
                                    <Controller
                                        control={control}
                                        name="patients_datetime"
                                        render={({ field }) => (
                                            <DatePicker
                                                className={`p-1 pl-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 w-full ${
                                                            errors.patients_datetime ? "border-red-500" : "border-gray-300"
                                                        }`}
                                                type="text"
                                                selected={field.value}
                                                onChange={(date) => field.onChange(date)}
                                                minDate={new Date()}
                                                locale="vi"
                                                timeInputLabel="Giờ:"
                                                dateFormat="dd/MM/yyyy HH:mm"
                                                showTimeInput
                                            />
                                        )}
                                    />
                                    {errors.patients_datetime && (
                                    <p className="text-red-500 text-xs top-full left-0 mt-0.5">
                                        {errors.patients_datetime.message}
                                    </p>
                                    )}
                                </div>
                            </div>
                            <div className="flex mb-3">
                                <label className="mt-1 ml-4 w-32" htmlFor="Số tt:">Số TT:</label>
                                <div className="flex-1 flex flex-col">
                                    <input className="w-full p-1 pl-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    type="text"
                                    disabled
                                    {...register("patients_number")}/>
                                </div>
                            </div>
                            <div className="flex mb-3">
                                <label className="mt-1 ml-4 w-32" htmlFor="Tên bênh nhân:">Tên bênh nhân:</label>
                                <div className="flex-1 flex flex-col">
                                    <input className={` w-full p-1 pl-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500
                                                        ${errors.patients_name ? "border-red-500" : "border-gray-300"}`}
                                    type="text"
                                    {...register("patients_name")}/>
                                    {errors.patients_name && (
                                        <p className="text-red-500 text-xs top-full left-0 mt-0.5">
                                            {errors.patients_name.message}
                                        </p>
                                    )}
                                </div>
                            </div>
                            <div className="flex mb-3">
                                <label className="mt-1 ml-4 w-32" htmlFor="Giới tính:">Giới tính:</label>
                                <div className="flex-1 flex flex-col">
                                    <input className={`w-full p-1 pl-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                                        ${errors.patients_gender ? "border-red-500" : "border-gray-300"}`}
                                    type="text"
                                    {...register("patients_gender")}/>
                                    {errors.patients_gender && (
                                        <p className="text-red-500 text-xs top-full left-0 mt-0.5">
                                            {errors.patients_gender.message}
                                        </p>
                                    )}
                                </div>
                            </div>
                            <div className="flex mb-3">
                                <label className="mt-1 ml-4 w-32" htmlFor="CCCD:">CCCD:</label>
                                <div className="flex-1 flex flex-col">
                                    <input className={`w-full p-1 pl-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500
                                                        ${errors.patients_identify ? "border-red-500" : "border-gray-300"}`}
                                    type="text"
                                    {...register("patients_identify")}/>
                                    {errors.patients_identify && (
                                        <p className="text-red-500 text-xs top-full left-0 mt-0.5">
                                            {errors.patients_identify.message}
                                        </p>
                                    )}
                                </div>
                            </div>
                            <div className="flex mb-3">
                                <label className="mt-1 ml-4 w-32" htmlFor="Ngày sinh:">Ngày sinh:</label>
                                <div className="flex-1 flex flex-col">
                                    <input className={`w-full p-1 pl-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                                        ${errors.patients_bird ? "border-red-500" : "border-gray-300"}`}
                                    type="text"
                                    {...register("patients_bird")}/>
                                    {errors.patients_bird && (
                                        <p className="text-red-500 text-xs top-full left-0 mt-0.5">
                                            {errors.patients_bird.message}
                                        </p>
                                    )}
                                </div>
                            </div>
                            <div className="flex mb-3">
                                <label className="mt-1 ml-4 w-32" htmlFor="Điện thoại">Điện thoại</label>
                                <div className="flex-1 flex flex-col">
                                    <input className={`w-full p-1 pl-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                                        ${errors.patients_phone ? "border-red-500" : "border-gray-300"}`}
                                    type="text"
                                    {...register("patients_phone")}/>
                                    {errors.patients_phone && (
                                        <p className="text-red-500 text-xs top-full left-0 mt-0.5">
                                            {errors.patients_phone.message}
                                        </p>
                                    )}
                                </div>
                            </div>
                            <div className="flex mb-3">
                                <label className="mt-1 ml-4 w-32" htmlFor="Dân tộc:">Dân tộc:</label>
                                <div className="flex-1 flex flex-col">
                                    <select
                                        id="Dân tộc"
                                        name="nation_id"
                                        className={`w-full p-1 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                                    ${errors.nation_id ? "border-red-500" : "border-gray-300"}`}
                                        {...register("nation_id")}
                                    >
                                        <option hidden value="">-- Chọn dân tộc--</option>
                                        {Nation.map(item => (
                                            <option key={item.nation_id} value={item.nation_id}>{item.nation_name}</option>
                                        ))}
                                    </select>
                                    {errors.nation_id && (
                                        <p className="text-red-500 text-xs top-full left-0 mt-0.5">
                                            {errors.nation_id.message}
                                        </p>   
                                    )}
                                </div>
                            </div>
                            <div className="flex mb-3">
                                <label className="mt-1 ml-4 w-32" htmlFor="Quốc tịch">Quốc tịch:</label>
                                <div className="flex-1 flex flex-col">
                                    <select
                                        id="Quốc tịch"
                                        name="nationality_id"
                                        className="w-full p-1 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        {...register("nationality_id")}
                                    >
                                        <option hidden value="1">Việt Nam</option>
                                        {Nationality.map(item => (
                                            <option key={item.nationality_id} value={item.nationality_id}>{item.nationality_name}</option>
                                        ))}
                                    </select>  
                                </div> 
                            </div>
                            <div className="flex mb-3">
                                <label className="mt-1 ml-4 w-32" htmlFor="Nghề nghiệp:">Nghề nghiệp:</label>
                                <div className="flex-1 flex flex-col">
                                    <input className="w-full p-1 pl-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    type="text"
                                    {...register("patients_job")}/>
                                </div>
                            </div>
                            <div className="flex mb-3">
                                <label className="mt-1 ml-4 w-32" htmlFor="Nơi làm việc:">Nơi làm việc:</label>
                                <div className="flex-1 flex flex-col">
                                    <input className="w-full p-1 pl-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    type="text"
                                    {...register("patients_workplace")}/>
                                </div>
                            </div>
                            <div className="flex mb-3">
                                <label className="mt-1 ml-4 w-32" htmlFor="Tỉnh">Tỉnh:</label>
                                <div className="flex-1 flex flex-col">
                                    <select
                                        id="Tỉnh"
                                        className="w-full p-1 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        value={selectedProvince}
                                        onChange={ async(e) => {
                                            await handleProvinceChange(e.target.value)
                                        }}
                                    >
                                        <option hidden value="0">-- Chọn Tỉnh --</option>
                                        {Province.map(item => (
                                            <option key={item.province_id} value={item.province_id}>{item.province_name}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>
                            <div className="flex mb-3">
                                <label className="mt-1 ml-4 w-32" htmlFor="Phường">Phường:</label>
                                <div className="flex-1 flex flex-col">
                                    <select
                                        id="Phường"
                                        name="ward_id"
                                        className="w-full p-1 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        {...register("ward_id")}
                                        value={selectedWard}
                                        onChange={(e) => {
                                            setSelectedWard(e.target.value)
                                            setValue("ward_id",e.target.value)
                                        }}
                                        disabled = {!selectedProvince}
                                    >
                                        <option hidden value="0">-- Chọn Phường --</option>
                                        {Ward.map((w) => (
                                            <option key={w.ward_id} value={w.ward_id}>{w.ward_name}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>
                            <div className="col-span-full">
                                <hr className="border-t border-blue-600 mx-4"/>
                            </div>
                            <div className="flex mb-3">
                                <label className="mt-1 ml-4 w-32" htmlFor="Phòng đăng ký:">Phòng ĐK:</label>
                                <div className="flex-1 flex flex-col">
                                    <select
                                        id="phongdk"
                                        className="w-full p-1 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    >
                                        <option value="">-- Chọn phòng --</option>
                                        <option value="pk1">Phòng khám 1</option>
                                        <option value="pk2">Phòng khám 2</option>
                                        <option value="pk3">Phòng khám 3</option>
                                    </select>
                                </div>
                            </div>
                            <div className="col-span-full">
                                <hr className="border-t border-blue-600 -mt-3 mx-4"/>
                            </div>
                            <div className="flex mb-3">
                                <label className="mt-1 ml-4 w-32" htmlFor="Hình thức đến:">Hình thức đến:</label>
                                <div className="flex-1 flex flex-col">
                                    <select
                                        id="phongdk"
                                        {...register("patients_fromto")}
                                        className="w-full p-1 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    >
                                        <option value="">-- Chọn hình thức --</option>
                                        <option value="1">1.Tự đến</option>
                                        <option value="2">2.Chuyển viện đến</option>
                                        <option value="3">3.Cấp cứu</option>
                                    </select>
                                </div>
                            </div>
                            <div className="flex mb-3">
                                <label className="mt-1 ml-4 w-32" htmlFor="Lý do:">Lý do vào viện:</label>
                                <div className="flex-1 flex flex-col">
                                    <input className="w-full p-1 pl-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        type="text"
                                        {...register("patients_reasion")}
                                    />
                                </div>
                            </div>
                            <div className="px-4 pb-4 flex justify-start">
                                <button className="bg-blue-500 text-white w-20 py-2 rounded hover:bg-blue-600" type="submit">
                                    Lưu
                                </button>
                                <button className="bg-red-500 text-white w-20 ml-4 py-2 rounded hover:bg-blue-600" type="button" 
                                        onClick={() => {
                                            reset(),
                                            setSelectedProvince("0");
                                        }}>
                                    Làm mới
                                </button>
                                <button className="bg-red-500 text-white w-20 ml-4 py-2 rounded hover:bg-blue-600" type="button" 
                                        onClick={onDeletePatient}>
                                    Xóa
                                </button>
                            </div>
                    </form>
                </div>
                
                <Patient onSelectPatient={handleSelectPatient} />
            </div>
        </>
    );
}

export default Content;