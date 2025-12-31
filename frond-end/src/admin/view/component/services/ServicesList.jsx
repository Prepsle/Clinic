import React, { useState, useEffect } from "react";
import { Table, Button, Modal, Form, Input, Popconfirm } from "antd";
import ModalCreateService from "./ModalCreateService"
import authAxios from "../../../../helper/authaxios";
import { useServicesStore } from "../../../../store/ServicesStore";

const ServicesList = () => {
    const [openResponsive, setopenResponsive] = useState(false);
    const [editingItem, setEditingItem] = useState(null);
    const [searchText, setSearchText] = useState("");
    const services = useServicesStore((state) => state.services);
    const getServices = useServicesStore((state) => state.getServices);
    const deleteService = useServicesStore((state) => state.deleteService); 
    const handleCloseModal = () => {
        setEditingItem(null);
        setopenResponsive(false);
    }

    useEffect(() => {
        getServices();
    },[])

    const filteredServices = services.filter((s) =>
        s.services_code?.toLowerCase().includes(searchText.toLowerCase()) ||
        s.services_name?.toLowerCase().includes(searchText.toLowerCase())
    );

    const onDeleteService = async(id) => {
        if (!id) {
            alert("Không có dịch vụ để xóa");
            return;
        }

        if (!window.confirm("Bạn có chắc muốn xóa dịch vụ này?")) return;

        await deleteService(id);
    };

    const columns = [
        { title: "Mã dịch vụ", dataIndex: "services_code" },
        { title: "Tên dịch vụ", dataIndex: "services_name" },
        { title: "Giá", dataIndex: "services_prices",
            render: (value) =>
                new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(value)
         },
        { title: "Đơn vị", dataIndex: "services_unit" },
        {
        title: "Hành động",
        render: (_, record) => (
            <>
                <Button type="primary"
                        onClick={() => {
                                setEditingItem(record);
                                setopenResponsive(true);
                              }}>
                    Sửa
                </Button>
                <Button className="ml-2" danger type="default"
                        onClick={() => {
                            onDeleteService(record.services_id)
                        }}>
                    Xóa
                </Button>
            </>
        ),
        },
    ];

    return (
        <div>
        <h2 style={{ marginBottom: 16 }}>Quản lý dịch vụ</h2>

        <Button
            type="primary"
            style={{ marginBottom: 16 }}
            onClick={() => {
              setEditingItem(null);
              setopenResponsive(true);
            }}
        >
            + Thêm dịch vụ
        </Button>
        <ModalCreateService
            open={openResponsive}
            onClose={handleCloseModal}
            editData={editingItem}
        />

        <Input.Search
            placeholder="Tìm theo mã hoặc tên dịch vụ"
            allowClear
            style={{ width: 300, marginBottom: 16, float: 'right' }}
            onChange={(e) => setSearchText(e.target.value)}
        />

        <Table
            dataSource={filteredServices}
            columns={columns}
            rowKey="services_id"
            bordered
            pagination={{ pageSize: 6 }}
        />
        </div>
    );
};

export default ServicesList;
