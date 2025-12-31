import React, { useState,useEffect } from 'react';
import { Button, Flex, Modal } from 'antd';
import { EyeInvisibleOutlined, EyeOutlined } from "@ant-design/icons";
import { Controller, useForm } from "react-hook-form";
import { useServicesStore } from '../../../../store/ServicesStore';

const App = ({editData, open, onClose}) => {
    const [selectedId, setSelectedId] = useState(null);
    const createService = useServicesStore((state) => state.createService);
    const updateService = useServicesStore((state) => state.updateService);
    const {
        register,
        handleSubmit,
        watch,
        control,
        setValue,
        reset,
        } = useForm({
        defaultValues: {
            services_name: '',
            services_code: '',
            services_prices: '',
            services_unit: '',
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
          setSelectedId(editData.services_id);
          reset({
            services_name: editData.services_name,
            services_code: editData.services_code,
            services_prices: editData.services_prices,
            services_unit: editData.services_unit,
          });
        } else {
          setSelectedId(null);
          reset({
            services_name: '',
            services_code: '',
            services_prices: '',
            services_unit: '',
          });
        }
    }, [editData, reset]);

    const onSubmit = async(data) => {
      const service = {
        ...data,
        services_name: data.services_name,
        services_code: data.services_code,
        services_prices: data.services_prices,
        services_unit: data.services_unit,
      }
      if (selectedId) {
      await updateService(selectedId,service)
    } else {
      await createService(service);
    }

      reset()
      onClose()
    }

    return (
      <Flex vertical gap="middle" align="flex-start">
        <Modal
          title={selectedId ? "Chỉnh sửa dịch vụ" : "Thêm mới dịch vụ"}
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
                      <label className="mt-1 ml-4 w-32" htmlFor="Mã Bệnh Nhân:">Tên dịch vụ:</label>
                      <div className="flex-1 flex flex-col">
                          <input className="w-full p-1 pl-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                              name="users_name"
                              type="text"
                              {...register("services_name")}/>
                      </div>
                  </div>    
                  <div className="flex mb-3">
                      <label className="mt-1 ml-4 w-32" htmlFor="Mã Bệnh Nhân:">Mã dịch vụ:</label>
                      <div className="flex-1 flex flex-col">
                          <input className="w-full p-1 pl-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                              name="users_phone"
                              type="text"
                              {...register("services_code")}/>
                      </div>
                  </div>    
                  <div className="flex mb-3">
                      <label className="mt-1 ml-4 w-32" htmlFor="Mã Bệnh Nhân:">Giá tiền:</label>
                      <div className="flex-1 flex flex-col">
                          <input className="w-full p-1 pl-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                              name="users_role"
                              type="text"
                              {...register("services_prices")}/>
                      </div>
                  </div>    
                  <div className="flex mb-3 relative">
                    <label className="mt-1 ml-4 w-32">Đơn vị:</label>
                    <div className="flex-1 flex flex-col relative">
                      <input
                        {...register("services_unit")}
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