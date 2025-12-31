import React, { useEffect, useState } from 'react';
import { Button, Flex, Modal } from 'antd';
import { useForm,Controller } from "react-hook-form"
import DatePicker  from "react-datepicker";
import {parseISO, set} from "date-fns"
import ChooseServices from "./ChooseServices.jsx"
const ListSers = ({record,services}) => {

  const [openResponsive, setOpenResponsive] = useState(false);
  const [search, setSearch] = useState("");

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    control,
    formState:{errors},
  } = useForm({
    defaultValues: {
      medical_records_id: "",
      medical_records_code: "",
      medical_records_date: "",
      medical_records_mmHg: "",
      medical_records_h: "",
      medical_records_kg: "",
      medical_records_bpm: "",
      patients_id: "",

      patients_identify: "",
      patients_name: "",
    }
  })

  useEffect(() => {
    if (record) {
      setValue("medical_records_id", record.medical_records_id);
      setValue("medical_records_code", record.medical_records_code);
      setValue("medical_records_date", record.medical_records_date ? formatDateFE(record?.medical_records_date) : "");
      setValue("medical_records_mmHg", record.medical_records_mmHg);
      setValue("medical_records_h", record.medical_records_h);
      setValue("medical_records_kg", record.medical_records_kg);
      setValue("medical_records_bpm", record.medical_records_bpm);

      setValue("patients_id", record?.patients_id);
      setValue("patients_name", record?.patients?.patients_name);
      setValue("patients_identify", record?.patients?.patients_identify);
    }
  })

  const formatDateFE = (input) => {
    if (!input) return null;
      return parseISO(input)
  }

  return (
    <Flex vertical gap="middle" align="flex-start">
      {/* Responsive */}
      <Button className="bg-blue-500 text-white w-24 h-10 py-2 rounded hover:bg-blue-600" type="primary" onClick={() => setOpenResponsive(true)}>
        Kê dịch vụ
      </Button>
      <Modal
        title="Đăng ký dịch vụ"
        centered
        open={openResponsive}
        onCancel={() => setOpenResponsive(false)}
        footer={[
          <Button key="cancel" onClick={() => setOpenResponsive(false)}>
            Thoát
          </Button>
        ]}

        width={{
          xs: '90%',
          sm: '90%',
          md: '90%',
          lg: '90%',
          xl: '90%',
          xxl: '90%',
        }}
        style={{ top: 0, paddingBottom: 0, height: "100vh" }}
        styles={{ height: "calc(100vh - 110px)", overflowY: "auto" }}
      >
      <div className="flex mt-10 w-full">
        <div className="bg-neutral-100 mx-4 rounded-2xl shadow-lg w-full h-60 flex flex-col justify-between">
          <form className="mt-4 grid grid-cols-4 gap-4 min-w-screen">
            <div className="flex mb-4">
              <label className="mt-1 ml-4 w-16" htmlFor="">Mã KCB:</label>
              <div className="flex-1 flex flex-col mr-4">
                <input className="w-full p-1 pl-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" type="text"
                disabled
                {...register("medical_records_code")}/>
              </div>
            </div>
            <div className="flex mb-3">
              <label className="mt-1 ml-4 w-16" htmlFor="Tên bệnh nhân:">Mã BN:</label>
              <div className="flex-1 flex flex-col mr-4">
                <input className="w-full p-1 pl-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" type="text"
                disabled
                {...register("patients_id")}/>
              </div>
            </div>
            <div className="flex mb-3">
              <label className="mt-1 ml-4 w-28" htmlFor="Mã Bệnh Nhân:">Tên bệnh nhân:</label>
              <div className="flex-1 flex flex-col mr-4">
                <input className="w-full p-1 pl-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" type="text"
                {...register("patients_name")}/>
              </div>
            </div>
            <div className="flex mb-3">
              <label className="mt-1 ml-4 w-14" htmlFor="Mã Bệnh Nhân:">CCCD:</label>
              <div className="flex-1 flex flex-col mr-4">
                <input className="w-full p-1 pl-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" type="text"
                {...register("patients_identify")}/>
              </div>          
            </div>
            <div className="flex mb-3">
              <label className="mt-1 ml-4 w-20" htmlFor="Mã Bệnh Nhân:">Ngày đký:</label>
              <div className="flex-1 flex flex-col mr-4">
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
            <div className="flex mb-3">
              <label className="mt-1 ml-4 w-20" htmlFor="Mã Bệnh Nhân:">Huyết áp:</label>
              <div className="flex-1 flex flex-col mr-4 relative">
                <input className="w-full p-1 pl-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" type="text"
                {...register("medical_records_mmHg")}/>
                <span className="absolute inset-y-0 right-2 flex items-center text-gray-500 text-sm pointer-events-none">
                  mmHg
                </span>
              </div>          
            </div>
            <div className="flex mb-3">
              <label className="mt-1 ml-4 w-20" htmlFor="Mã Bệnh Nhân:">Chiều cao:</label>
              <div className="flex-1 flex flex-col mr-4 relative">
                <input className="w-full p-1 pl-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" type="text"
                {...register("medical_records_h")}/>
                <span className="absolute inset-y-0 right-2 flex items-center text-gray-500 text-sm pointer-events-none">
                  h
                </span>
              </div>          
            </div>
            <div className="flex mb-3">
              <label className="mt-1 ml-4 w-20" htmlFor="Mã Bệnh Nhân:">Cân nặng:</label>
              <div className="flex-1 flex flex-col mr-4 relative">
                <input className="w-full p-1 pl-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" type="text"
                {...register("medical_records_kg")}/>
                <span className="absolute inset-y-0 right-2 flex items-center text-gray-500 text-sm pointer-events-none">
                  kg
                </span>
              </div>          
            </div>
            <div className="flex mb-3">
              <label className="mt-1 ml-4 w-20" htmlFor="Mã Bệnh Nhân:">Nhịp tim:</label>
              <div className="flex-1 flex flex-col mr-4 relative">
                <input className="w-full p-1 pl-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" type="text"
                {...register("medical_records_bpm")}/>
                <span className="absolute inset-y-0 right-2 flex items-center text-gray-500 text-sm pointer-events-none">
                  bpm
                </span>
              </div>          
            </div>  
            <div className="flex mb-3">
              <label className="mt-1 ml-4 w-20" htmlFor="Mã Bệnh Nhân:">Tổng tiền:</label>
              <div className="flex-1 flex flex-col mr-4">
                <input className="w-full p-1 pl-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" type="text"/>
              </div>          
            </div>
          </form>
        </div>
      </div>
      <div className='mt-6'>
        <ChooseServices services={services} records={record}/>
      </div>
      </Modal>
    </Flex>
  );
};
export default ListSers;