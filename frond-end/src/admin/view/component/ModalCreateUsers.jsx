import React, { useState,useEffect } from 'react';
import { Button, Flex, Modal } from 'antd';
import { EyeInvisibleOutlined, EyeOutlined } from "@ant-design/icons";
import { Controller, useForm } from "react-hook-form";
import { useUserStore } from "../../../store/UserStore";

const App = ({editData, open, onClose}) => {
    const [selectedId, setSelectedId] = useState(null);
    const [showPassword, setShowPassword] = useState(false);
    const createUser = useUserStore((state) => state.createUser)
    const updateUser = useUserStore((state) => state.updateUser)
    const {
        register,
        handleSubmit,
        watch,
        control,
        setValue,
        reset,
        } = useForm({
        defaultValues: {
            users_id: '',
            users_name: '',
            users_phone: '',
            users_role: '',
            users_password: '',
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
          setSelectedId(editData.users_id);
          reset({
            users_name: editData.users_name,
            users_phone: editData.users_phone,
            users_role: editData.users_role,
            users_password: editData.users_password,
          });
        } else {
          setSelectedId(null);
          reset({
            users_name: '',
            users_phone: '',
            users_role: '',
            users_password: '',
          });
        }
    }, [editData, reset]);

    const onSubmit = async(data) => {
      const user = {
        ...data,
        users_name: data.users_name,
        users_password: data.users_password,
        users_phone: data.users_phone,
        users_role: data.users_role,
      }
      if (selectedId) {
      await updateUser(selectedId,user)
    } else {
      await createUser(user);
    }

      reset()
      onClose()
    }

    return (
      <Flex vertical gap="middle" align="flex-start">
        <Modal
          title={selectedId ? "Chỉnh sửa nhân viên" : "Thêm mới nhân viên"}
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
                      <label className="mt-1 ml-4 w-32" htmlFor="Mã Bệnh Nhân:">Tên nhân viên:</label>
                      <div className="flex-1 flex flex-col">
                          <input className="w-full p-1 pl-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                              name="users_name"
                              type="text"
                              {...register("users_name")}/>
                      </div>
                  </div>    
                  <div className="flex mb-3">
                      <label className="mt-1 ml-4 w-32" htmlFor="Mã Bệnh Nhân:">Số điện thoại:</label>
                      <div className="flex-1 flex flex-col">
                          <input className="w-full p-1 pl-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                              name="users_phone"
                              type="text"
                              {...register("users_phone")}/>
                      </div>
                  </div>    
                  <div className="flex mb-3">
                      <label className="mt-1 ml-4 w-32" htmlFor="Mã Bệnh Nhân:">Chức vụ:</label>
                      <div className="flex-1 flex flex-col">
                          <select
                            className="w-full p-1 pl-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            {...register("users_role")}
                            name="users_role"
                          >
                            <option value="">-- Chọn chức vụ --</option>
                            <option value="nhân viên">Nhân viên</option>
                            <option value="admin">Admin</option>
                          </select>
                      </div>
                  </div>    
                  <div className="flex mb-3 relative">
                    <label className="mt-1 ml-4 w-32">Mật khẩu:</label>
                    <div className="flex-1 flex flex-col relative">
                      <input
                        type={showPassword ? "text" : "password"}
                        {...register("users_password")}
                        className="w-full p-1 pl-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 pr-10"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400"
                      >
                        {showPassword ? <EyeOutlined /> : <EyeInvisibleOutlined />}
                      </button>
                    </div>
                  </div>              
              </form>
          </div>  
        </Modal>
      </Flex>
    );
};
export default App;