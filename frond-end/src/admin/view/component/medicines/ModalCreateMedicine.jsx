import React, { useState,useEffect } from 'react';
import { Button, Flex, Modal } from 'antd';
import { EyeInvisibleOutlined, EyeOutlined } from "@ant-design/icons";
import { Controller, useForm } from "react-hook-form";
import { usePrescribesStore } from '../../../../store/prescribes';

const App = ({editData, open, onClose}) => {
    const [selectedId, setSelectedId] = useState(null);
    const creatPrescribes = usePrescribesStore((state) => state.create);
    const updatePrescribes = usePrescribesStore((state) => state.update);
    const {
        register,
        handleSubmit,
        watch,
        control,
        setValue,
        reset,
        } = useForm({
        defaultValues: {
            prescribes_name: '',
            prescribes_code: '',
            prescribes_princes: '',
            prescribes_dosage: '',
        }
    })
    const formValues = watch()
    useEffect(() => {
      if (editData) {
        reset(editData);
      }
    }, [editData]);
    useEffect(() => {
        if (editData) {
          setSelectedId(editData.prescribes_id);
          reset({
            prescribes_code: editData.prescribes_code,
            prescribes_name: editData.prescribes_name,
            prescribes_princes: editData.prescribes_princes,
            prescribes_dosage: editData.prescribes_dosage,
          });
        } else {
          setSelectedId(null);
          reset({
            prescribes_name: '',
            prescribes_code: '',
            prescribes_princes: '',
            prescribes_dosage: '',
          });
        }
    }, [editData, reset]);

    const onSubmit = async(data) => {
      const prescribes = {
        ...data,
        prescribes_code: data.prescribes_code,
        prescribes_name: data.prescribes_name,
        prescribes_princes: data.prescribes_princes,
        prescribes_dosage: data.prescribes_dosage,
      }
      if (selectedId) {
      await updatePrescribes(selectedId, prescribes);
    } else {
      await creatPrescribes(prescribes);
    }

      reset()
      onClose()
    }

    return (
      <Flex vertical gap="middle" align="flex-start">
        <Modal
          title={selectedId ? "Chỉnh sửa thuốc" : "Thêm mới thuốc"}
          centered
          open={open}
          onOk={handleSubmit(onSubmit)}
          onCancel={() => {
            onClose();
          }}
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
                      <label className="mt-1 ml-4 w-32" htmlFor="Mã Bệnh Nhân:">Tên thuốc:</label>
                      <div className="flex-1 flex flex-col">
                          <input className="w-full p-1 pl-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                              name="users_name"
                              type="text"
                              {...register("prescribes_name")}/>
                      </div>
                  </div>    
                  <div className="flex mb-3">
                      <label className="mt-1 ml-4 w-32" htmlFor="Mã Bệnh Nhân:">Mã thuốc:</label>
                      <div className="flex-1 flex flex-col">
                          <input className="w-full p-1 pl-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                              name="users_phone"
                              type="text"
                              {...register("prescribes_code")}/>
                      </div>
                  </div>    
                  <div className="flex mb-3">
                      <label className="mt-1 ml-4 w-32" htmlFor="Mã Bệnh Nhân:">Giá tiền:</label>
                      <div className="flex-1 flex flex-col">
                          <input className="w-full p-1 pl-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                              name="users_role"
                              type="text"
                              {...register("prescribes_princes")}/>
                      </div>
                  </div>    
                  <div className="flex mb-3 relative">
                    <label className="mt-1 ml-4 w-32">Liều dùng:</label>
                    <div className="flex-1 flex flex-col relative">
                      <input
                        {...register("prescribes_dosage")}
                        className="w-full p-1 pl-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 pr-10"
                      />
                    </div>
                  </div>              
              </form>
          </div>  
        </Modal>
      </Flex>
    );
};
export default App;