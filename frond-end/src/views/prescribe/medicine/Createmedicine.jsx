import React, { useEffect, useState } from 'react';
import { Button, Flex, Modal, Select } from 'antd';
import { Controller, useForm } from "react-hook-form";
import {
  PlusIcon,
} from "@heroicons/react/24/outline";
import { useMedicineStore } from '../../../store/MedicineStore';
const App = ({editData, open, onClose}) => {
  const [options, setOptions] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const Medicines = useMedicineStore((state) => state.Medicines)
  const getAll = useMedicineStore((state) => state.getAll)
  const createBunker = useMedicineStore((state) => state.createBunker)
  const updateBunker = useMedicineStore((state) => state.updateBunker)

  const {
    register,
    handleSubmit,
    watch,
    control,
    setValue,
    reset,
  } = useForm({
    defaultValues: {
      medicines_bunker_code: '',
      prescribes_id: undefined,
      prescribes_code: '',
      medicines_bunker_quantity: '',
      medicines_bunker_usedate: '',
      create_at: '',
  }
})

  useEffect(() => {
    getAll();
  }, []);

  useEffect(() => {
    if (editData) {
      reset(editData);
    }
  }, [editData]);

  useEffect(() => {
    if (Medicines && Medicines.length > 0) {
      const mappedOptions = Medicines.map(med => ({
        value: med.prescribes_id,
        label: med.prescribes_name,
      }));
      setOptions(mappedOptions);
    }
  }, [Medicines]);

  useEffect(() => {
    if (editData) {
      setSelectedId(editData.id);
      reset({
        medicines_bunker_code: editData.ingredient,
        prescribes_code: editData.code,
        medicines_bunker_quantity: editData.quantity,
        medicines_bunker_usedate: editData.expiry,
        create_at: editData.create_at,
        prescribes_id: editData.pre_id,
      });
    } else {
      setSelectedId(null);
      reset({
        medicines_bunker_code: '',
        prescribes_code: '',
        medicines_bunker_quantity: '',
        medicines_bunker_usedate: '',
        create_at: '',
        prescribes_id: undefined,
      });
    }
  }, [editData, reset]);

  const onSubmit = async(data) => {
    const bunker = {
      ...data,
      medicines_bunker_code: data.medicines_bunker_code?.toString().trim(),
      prescribes_id: data.prescribes_id ? Number(data.prescribes_id) : undefined,
      medicines_bunker_quantity: data.medicines_bunker_quantity ? Number(data.medicines_bunker_quantity) : undefined,
      medicines_bunker_usedate: data.medicines_bunker_usedate ? new Date(data.medicines_bunker_usedate).toISOString().trim() : null,
      create_at: data.create_at ? new Date(data.create_at).toISOString().trim() : null,
    }
    
    if (selectedId) {
      await updateBunker(selectedId,bunker)
    } else {
      await createBunker(bunker);
    }

    reset()
    onClose()
  }
  
  return (
    <Flex vertical gap="middle" align="flex-start">
      {/* Responsive */}
      {/* <Button className="flex items-center gap-1 border px-2 py-4 text-base rounded-lg hover:bg-gray-100" type="primary" onClick={() => setOpenResponsive(true)}>
        <PlusIcon className="w-5 h-6" />
        Thêm thuốc
      </Button> */}
      <Modal
        title={selectedId ? "Chỉnh sửa kho thuốc" : "Thêm mới kho thuốc"}
        centered
        open={open}
        onOk={handleSubmit(onSubmit)}
        onCancel={() => {
          reset();
          onClose();
        }}
        afterClose={() => reset()}
        maskClosable={false}
        okText="Lưu"
        cancelText="Thoát"
        width={{
          xs: '90%',
          sm: '80%',
          md: '70%',
          lg: '60%',
          xl: '50%',
          xxl: '40%',
        }}
      >
        <div className='container mt-5'>
            <form className="grid grid-cols-2 gap-5">
                <div className="flex mb-3">
                    <label className="mt-1 ml-4 w-32" htmlFor="Mã Bệnh Nhân:">Mã nhập hàng:</label>
                    <div className="flex-1 flex flex-col">
                        <input className="w-full p-1 pl-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            name="medicines_bunker_code"
                            type="text"
                            {...register("medicines_bunker_code")}/>
                    </div>
                </div>    
                <div className="flex mb-3">
                    <label className="mt-1 ml-4 w-32" htmlFor="Mã Bệnh Nhân:">Tên thuốc:</label>
                    <Controller
                      className="flex-1 flex flex-col"
                      control={control}
                      name='prescribes_id'
                      render={({ field }) => (
                        <Select
                          {...field}
                          className="flex-1"
                          showSearch
                          filterOption={(input, option) =>
                            (option?.label ?? '').toLowerCase().includes(input.toLowerCase())
                          }
                          placeholder="Chọn thuốc"
                          options={options}
                          onChange={(value) => {
                            field.onChange(value);
                            const selectedMedicine = Medicines.find(m => m.prescribes_id === value);

                            if (selectedMedicine) {
                              setValue("prescribes_code", selectedMedicine.prescribes_code);
                            }
                          }}
                        />
                      )}
                    />   
                </div>
                <div className="flex mb-3">
                    <label className="mt-1 ml-4 w-32" htmlFor="Mã Bệnh Nhân:">Mã thuốc:</label>
                    <div className="flex-1 flex flex-col">
                        <input className="w-full p-1 pl-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            name="prescribes_code"
                            type="text"
                            disabled
                            {...register("prescribes_code")}/>
                    </div>
                </div>    
                <div className="flex mb-3">
                    <label className="mt-1 ml-4 w-32" htmlFor="Mã Bệnh Nhân:">Số lượng:</label>
                    <div className="flex-1 flex flex-col">
                        <input className="w-full p-1 pl-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            name="medicines_bunker_quantity"
                            type="number"
                            {...register("medicines_bunker_quantity")}/>
                    </div>
                </div>    
                <div className="flex mb-3">
                    <label className="mt-1 ml-4 w-32" htmlFor="Mã Bệnh Nhân:">Hạn sử dụng:</label>
                    <div className="flex-1 flex flex-col">
                        <input className="w-full p-1 pl-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            name="medicines_bunker_usedate"
                            type="date"
                            {...register("medicines_bunker_usedate")}/>
                    </div>
                </div>   
                <div className="flex mb-3">
                    <label className="mt-1 ml-4 w-32" htmlFor="Mã Bệnh Nhân:">Ngày tạo:</label>
                    <div className="flex-1 flex flex-col">
                        <input className="w-full p-1 pl-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            name="create_at"
                            type="datetime-local"
                            {...register("create_at")}/>
                    </div>
                </div>             
            </form>
        </div>
      </Modal>
    </Flex>
  );
};
export default App;