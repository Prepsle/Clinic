import { Table } from 'antd';
import React, { useState, useEffect } from "react";
import { useForm,Controller } from "react-hook-form";
import {parseISO, set, format} from "date-fns"
import { se, vi } from "date-fns/locale";
import { useRef } from "react";
import { useReactToPrint } from "react-to-print";
import DatePicker,{ registerLocale }  from "react-datepicker";
import KCBPatient from "../../components/table/KCBPatient";
import {userMedicalStore} from "../../store/MedicalRecordStore"
import {useMedicalServiceStore} from "../../store/MedicalServiceStore"
import { useMedicalPrescribesStore } from "../../store/MedicalPrescribesStore";
import { usePaymentStore } from "../../store/PaymentStore";
import PrintPayment from '../printf/PrintPayment';
import { date } from 'yup';

function Payments() {
    const [method, setMethod] = useState("Tiền mặt")
    const [disabled, setdisabled] = useState(null)
    const [SelectRecord, setSelectRecord] = useState(null)
    const [ServicesData, setServicesData] = useState([]);
    const [PrescribesData, setPrescribesData] = useState([]);
    const [totalServices, setTotalServices] = useState(0);
    const [totalPrescribes, setTotalPrescribes] = useState(0);
    const [totalPayment, setTotalPayment] = useState(0);
    const [moneyGive, setMoneyGive] = useState("");
    const [moneyGiveNumber, setMoneyGiveNumber] = useState(0);
    const [moneyChange, setMoneyChange] = useState("");
    const [paymentDate, setPaymentDate] = useState(new Date());
    const [dateb, setDate] = useState("");
    const [banks, setBanks] = useState([]);
    const [bankCode, setBankCode] = useState("BIDV");
    const [accountNumber, setAccountNumber] = useState("5101975694");
    const [accountName, setAccountName] = useState("PHAM QUANG PHONG");
    const [qrUrl, setQrUrl] = useState("");
    const getRecordByCode = userMedicalStore((state) => state.getRecordByCode)
    const medicalServices = useMedicalServiceStore((state) => state.medicalServices)
    const getMedicalServices = useMedicalServiceStore((state) => state.getMedicalServices)
    const medicalPrescribes = useMedicalPrescribesStore((state) => state.medicalPrescribes)
    const getMedicalPrescribes = useMedicalPrescribesStore((state) => state.getMedicalPrescribes)
    const CreatePayments = usePaymentStore((state) => state.CreatePayments)
    const GetAll = usePaymentStore((state) => state.GetAll)
    const payments = usePaymentStore((state) => state.payments)
    const paymentDetail = usePaymentStore((state) => state.paymentsDetail)
    const paymentByRecords = usePaymentStore((state) => state.paymentByRecords)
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
                medical_records_code: "",
            }
        })
    const formValues = watch();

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

    const formatDateFE = (input) => {
        if (!input) return null;
        return parseISO(input)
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

    useEffect(() => {
        const fetchBanks = async () => {
            try {
                const res = await fetch("https://api.vietqr.io/v2/banks");
                const data = await res.json();
                setBanks(data.data || []);
            } catch (err) {
                console.error("Lỗi lấy danh sách ngân hàng", err);
            }
        };

        fetchBanks();
    }, []);

    const handleCreateQR = () => {
        if (!accountNumber || !accountName) {
            alert("Vui lòng nhập Số TK và Tên TK");
            return;
        }

        const url = `https://img.vietqr.io/image/${bankCode}-${accountNumber}-compact2.png
            ?amount=${totalPayment}
            &accountName=${encodeURIComponent(accountName)}
            &addInfo=${encodeURIComponent(
                "Thanh toan KCB " + SelectRecord?.medical_records_code
            )}`;

        setQrUrl(url);
    };

    const printRef = useRef();
    const handlePrint = useReactToPrint({
        contentRef: printRef,
        documentTitle: "Phiếu Thanh Toán",
    });

    const columns = [
        {
            title: 'Mã dịch vụ',
            dataIndex: 'services_code',
        },
        {
            title: 'Tên dịch vụ',
            dataIndex: 'services_name', 
        },
        {
            title: 'Giá thành',
            className: 'column-money',
            dataIndex: 'services_prices',
        },
    ];

    useEffect(() => {
        if (SelectRecord?.medical_records_id) {
            getMedicalServices(SelectRecord.medical_records_id);
        }
    }, [SelectRecord]);

    useEffect(() => {
        if (medicalServices && medicalServices.length > 0) {
            const formatted = medicalServices.map((item, index) => {
                const price = Number(item.services?.services_prices || 0)
                return {
                    key: index,
                    services_code: item.services?.services_code,
                    services_name: item.services?.services_name,
                    prices: price,
                    services_prices: price.toLocaleString("vi-VN"),
                };
            });

            const sum = formatted.reduce(
                (acc, cur) => acc + cur.prices, 0 );
            setTotalServices(sum);
            setServicesData(formatted);
        } else {
            setServicesData([]);
            setTotalServices(0);
        }
    }, [medicalServices]);

    useEffect(() => {
        GetAll()
    },[])

    const columns1 = [
        {
            title: 'Mã thuốc',
            dataIndex: 'Prescribes_code',
        },
        {
            title: 'Tên thuốc',
            className: 'column-money',
            dataIndex: 'Prescribes_name',
            align: 'right',
        },
        {
            title: 'Số lượng',
            dataIndex: 'medical_prescribes_quantity',
        },
        {
            title: 'Đơn giá',
            dataIndex: 'medical_prescribes_princes',
        },
        {
            title: 'Thành tiền',
            dataIndex: 'total_pre',
        },
    ];

    useEffect(() => {
        if (SelectRecord?.medical_records_id) {
            getMedicalPrescribes(SelectRecord.medical_records_id);
        }
    }, [SelectRecord]);

    useEffect(() => {
        if (medicalPrescribes && medicalPrescribes.length > 0) {
            const formatted = medicalPrescribes.map((item, index) => {
                const price = Number(item?.medical_prescribes_princes || 0);
                const quantity = Number(item?.medical_prescribes_quantity || 0);
                const total = price * quantity
                return {
                    key: index,
                    Prescribes_code: item.prescribes?.prescribes_code,
                    Prescribes_name: item.prescribes?.prescribes_name,
                    medical_prescribes_quantity: quantity,
                    medical_prescribes_princes: price.toLocaleString("vi-VN"),
                    totals: total, 
                    total_pre: total.toLocaleString("vi-VN"), 
                };
            });

            const sum = formatted.reduce((acc, cur) => acc + cur.totals, 0);

            setTotalPrescribes(sum);
            setPrescribesData(formatted);
        } else {
            setPrescribesData([]);
            setTotalPrescribes(0);
        }
    }, [medicalPrescribes]);


    useEffect(() => {
        setTotalPayment(totalServices + totalPrescribes);
    }, [totalServices, totalPrescribes]);

    useEffect(() => {
        setValue("patients_datetime", new Date());
    }, []);
        
    const handleMoneyGiveChange = (e) => {
        let value = e.target.value;
        const numberValue = Number(value.replace(/\./g, "") || 0);
        setMoneyGiveNumber(numberValue);
        setMoneyGive(numberValue.toLocaleString("vi-VN"));
    };

    const handleMoneyGiveKeyDown = (e) => {
        if (e.key === "Enter") {
            const change = moneyGiveNumber - totalPayment;
            setMoneyChange(change > 0 ? change : 0);
        }
    };

    const handlerPayload = async(record) => {
        setValue("medical_records_code", record?.medicalrecords?.medical_records_code)
        setValue("patients_id",record?.medicalrecords?.patients_id)
        setValue("patients_name",record?.medicalrecords?.patients.patients_name || "");
        setValue("patients_identify",record?.medicalrecords?.patients.patients_identify || "");
        setValue("medical_records_date",record?.medicalrecords?.medical_records_date ? formatDateFE(record?.medicalrecords?.medical_records_date) : "");
        setValue("patients_datetime",record?.create_at ? formatDateFE(record?.create_at) : "");
        setMethod(record.payments_method)
        setTotalPayment(record.total_amount)
        setMoneyGive(record.paid_amount)
        setMoneyChange(record.change_amount)
        setSelectRecord(record) 
        setDate(record.create_at? formatDateFE(record?.create_at) : "")
    }
    const onSubmitPayment = async () => {
        if (!SelectRecord) {
            alert("Vui lòng chọn hồ sơ bệnh nhân trước!");
            return;
        }

        const payload = {
            medical_records_id: SelectRecord.medical_records_id,

            total_princes_services: totalServices.toString(),
            total_princes_prescribes: totalPrescribes.toString(),
            total_amount: totalPayment.toString(),

            paid_amount: String(method === "Tiền mặt" ? moneyGiveNumber : totalPayment),
            change_amount: String(method === "Tiền mặt" ? moneyChange : 0),

            payments_method: method,
            create_at: paymentDate.toISOString(),

            medical_services: medicalServices.map(item => ({
                medical_services_id: item.medical_services_id,
                medical_services_princes: item.medical_services_princes,
            })),

            medical_prescribes: medicalPrescribes.map(item => ({
                medical_prescribes_id: item.medical_prescribes_id,
                medical_prescribes_quantity: Number(item.medical_prescribes_quantity),
                medical_prescribes_princes: item.medical_prescribes_princes,
            }))
        };

        await CreatePayments(payload)
    };

    const historycolumns = [
        {
            title: 'Mã thanh toán',
            dataIndex: 'payments_id',
        },
        {
            title: 'Mã KCB',
            dataIndex: ['medicalrecords', 'medical_records_code'],
        },
        {
            title: 'Tên bệnh nhân',
            dataIndex: ['medicalrecords', 'patients', 'patients_name'],
        },
        {
            title: 'Tổng tiền',
            dataIndex: 'total_amount',
        },
        {
            title: 'Phương thức thanh toán',
            dataIndex: 'payments_method',
        },
        {
            title: 'Ngày thanh toán',
            dataIndex: 'create_at',
            render: (value) => {
                if (!value) return "";
                const date = parseISO(value);   // dùng formatDateFE cũng được
                return format(date, "dd/MM/yyyy HH:mm", { locale: vi });
            }
        },
    ];

    return (
        <>
            <div className="flex gap-4 mx-4">
                <div className="w-1/3 flex flex-col gap-4">
                    <div className="bg-neutral-100 pr-6 rounded-2xl shadow-lg flex flex-col justify-between">
                        <div className="mt-4 mx-4 font-semibold">
                            Thông tin bệnh nhân
                        </div>
                        <form className="flex flex-col gap-4 my-5">
                            <div className="pl-5 flex flex-col">
                                <label htmlFor="medical_records_code" className="mb-1">Mã KCB:</label>
                                <input
                                    type="text"
                                    name="medical_records_code"
                                    {...register("medical_records_code")}
                                    onKeyDown={handleEnterRecordCode}
                                    className="w-full p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                />
                            </div>
                            <div className="pl-5 flex flex-col">
                                <label htmlFor="patients_id" className="mb-1">Mã BN:</label>
                                <input
                                    type="text"
                                    name="patients_id"
                                    disabled
                                    {...register("patients_id")}
                                    className="w-full p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                />
                            </div>
                            <div className="pl-5 flex flex-col">
                                <label htmlFor="patients_name" className="mb-1">Tên BN:</label>
                                <input
                                    type="text"
                                    name="patients_name"
                                    {...register("patients_name")}
                                    className="w-full p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                />
                            </div>
                            <div className="pl-5 flex flex-col">
                                <label htmlFor="patients_identify" className="mb-1">Số CCCD:</label>
                                <input
                                    type="text"
                                    name="patients_identify"
                                    {...register("patients_identify")}
                                    className="w-full p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                />
                            </div>
                            <div className="pl-5 flex flex-col">
                                <label htmlFor="medical_records_date" className="mb-1">Ngày khám:</label>
                                <Controller
                                    control={control}
                                    name="medical_records_date"
                                    render={({ field }) => (
                                    <DatePicker
                                        className="w-full p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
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
                        </form>
                    </div>
                    <div className="w-full flex justify-start">
                        <KCBPatient onSelectRecord={handlerSelectRecord}/>
                    </div>
                    <div>
                        <Table 
                            columns={historycolumns} 
                            dataSource={payments}  
                            scroll={{ x: "max-content" }}
                            onRow={(record) => {
                                return {
                                    onClick: () => {
                                        handlerPayload(record);
                                        setdisabled(true);
                                    },
                                    style: { cursor: "pointer" },
                                };
                            }}
                        />
                    </div>
                </div>

                <div className="w-2/3 flex flex-col gap-4 bg-neutral-100 rounded-2xl shadow-lg p-4">
                    <div>
                        <Table
                            columns={columns}
                            dataSource={ServicesData}
                            bordered
                            pagination={false}
                            title={() => <div style={{ fontWeight: 'bold' }}>Danh sách các dịch vụ đã kê</div>}
                            footer={() => (
                                <div
                                    style={{
                                        display: 'flex',
                                        justifyContent: 'flex-end', 
                                        alignItems: 'center',
                                        gap: '10px',  
                                        fontWeight: 'bold',
                                    }}
                                >
                                    <label style={{ minWidth: '100px' }}>Tổng tiền:</label>
                                    <input
                                        type="text"
                                        value={totalServices.toLocaleString("vi-VN")}
                                        readOnly
                                        style={{
                                            border: '1px solid #ccc',
                                            padding: '6px 10px',
                                            borderRadius: '4px',
                                            width: '160px',
                                        }}
                                    />
                                </div>
                            )}
                        />
                    </div>
                    <div>
                        <Table
                            columns={columns1}
                            dataSource={PrescribesData}   
                            bordered
                            pagination={false}
                            title={() => <div style={{ fontWeight: 'bold' }}>Danh sách các thuốc đã kê</div>}
                            footer={() => (
                                <div
                                    style={{
                                        display: 'flex',
                                        justifyContent: 'flex-end', 
                                        alignItems: 'center',
                                        gap: '10px', 
                                        fontWeight: 'bold',
                                    }}
                                >
                                    <label style={{ minWidth: '100px' }}>Tổng tiền:</label>
                                    <input
                                        type="text"
                                        value={totalPrescribes.toLocaleString("vi-VN")}
                                        readOnly
                                        style={{
                                            border: '1px solid #ccc',
                                            padding: '6px 10px',
                                            borderRadius: '4px',
                                            width: '160px',
                                        }}
                                    />
                                </div>
                            )}
                        />
                    </div>
                    <div className="grid grid-cols-3 gap-4 mt-4 p-4 bg-gray-200 rounded">
                        <div className="flex items-center gap-2">
                            <label className="font-semibold w-32 text-right">Ngày thanh toán:</label>
                            <Controller
                                control={control}
                                name="patients_datetime"
                                render={({ field }) => (
                                <DatePicker
                                    className="border border-gray-300 rounded p-2 flex-1 w-full"
                                    type="text"
                                    selected={field.value}
                                    onChange={(date) => {
                                        field.onChange(date);
                                        setPaymentDate(date);
                                    }}
                                    minDate={new Date()}
                                    locale="vi"
                                    timeInputLabel="Giờ:"
                                    dateFormat="dd/MM/yyyy HH:mm"
                                    showTimeInput
                                />
                                )}
                            />                            
                        </div>
                        <div className="flex items-center gap-2">
                            <label className="font-semibold w-32 text-right">Tổng tiền:</label>
                            <input
                                type="text"
                                value={totalPayment.toLocaleString("vi-VN")}
                                className="border border-gray-300 rounded p-2 flex-1 w-full"
                            />
                        </div>
                        <div className="flex items-center gap-2">
                            <label className="font-semibold w-32 text-right">Hình thức trả:</label>
                            <select
                                value={method}
                                onChange={(e) => setMethod(e.target.value)}
                                className="border border-gray-300 rounded p-2 flex-1 w-full"
                            >
                                <option value="Tiền mặt">Tiền mặt</option>
                                <option value="Chuyển khoản">Chuyển khoản</option>
                            </select>
                        </div>
                        {method === "Tiền mặt" && (
                            <>
                                <div className="flex items-center gap-2">
                                    <label className="font-semibold w-32 text-right">Thanh toán:</label>
                                    <input
                                        type="text"
                                        value={moneyGive}
                                        onChange={handleMoneyGiveChange}
                                        onKeyDown={handleMoneyGiveKeyDown}
                                        className="border border-gray-300 rounded p-2 flex-1 w-full"
                                    />
                                </div>

                                <div className="flex items-center gap-2">
                                    <label className="font-semibold w-32 text-right">Hoàn trả:</label>
                                    <input
                                        type="text"
                                        value={moneyChange.toLocaleString("vi-VN")}
                                        disabled
                                        className="border border-gray-300 rounded p-2 flex-1 w-full"
                                    />
                                </div>
                                <div></div>
                            </>
                        )}
                        {method === "Chuyển khoản" && (
                            <div className="col-span-3 border-gray-300 p-4 rounded shadow grid grid-cols-3 gap-4">

                                <div className="flex flex-col">
                                    <label>Số tài khoản</label>
                                    <input
                                        type="text"
                                        value={accountNumber}
                                        onChange={(e) => setAccountNumber(e.target.value)}
                                        className="border rounded p-2"
                                    />
                                </div>

                                <div className="flex flex-col">
                                    <label>Tên tài khoản</label>
                                    <input
                                        type="text"
                                        value={accountName}
                                        onChange={(e) => setAccountName(e.target.value)}
                                        className="border rounded p-2"
                                    />
                                </div>

                                <div className="flex flex-col">
                                    <label>Ngân hàng</label>
                                    <select
                                        value={bankCode}
                                        onChange={(e) => setBankCode(e.target.value)}
                                        className="border rounded p-2"
                                    >
                                        <option value="">-- Chọn ngân hàng --</option>
                                        {banks.map((bank) => (
                                            <option key={bank.code} value={bank.code}>
                                                {bank.shortName} - {bank.name}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                <div className="col-span-3 flex justify-end">
                                    <button
                                        onClick={handleCreateQR}
                                        className="bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700"
                                    >
                                        Tạo mã QR
                                    </button>
                                </div>

                                {qrUrl && (
                                    <div className="col-span-3 flex justify-center mt-4">
                                        <img
                                            src={qrUrl}
                                            alt="QR chuyển khoản"
                                            className="w-72 h-72"
                                        />
                                    </div>
                                )}
                            </div>
                        )}

                        <div className="col-span-3 flex justify-end">
                            <button className="bg-blue-500 h-10 px-6 text-white text-sm rounded hover:bg-blue-600"
                                    onClick={onSubmitPayment}
                                    disabled={disabled}>
                                Thanh toán
                            </button>

                            <button
                                className="bg-blue-500 h-10 ml-2 px-6 text-white text-sm rounded hover:bg-blue-600"
                                onClick={handlePrint}
                                disabled={!SelectRecord}
                            >
                                In phiếu
                            </button>
                        </div>

                    </div>
                </div>
            </div>
            <div className='h-14'>

            </div>
            <div style={{ display: "none" }}>
                <PrintPayment
                    ref={printRef}
                    record={SelectRecord}
                    services={ServicesData}
                    prescribes={PrescribesData}
                    totalPayment={totalPayment}
                    payments={dateb}
                />
            </div>
        </>
    );
}

export default Payments;
