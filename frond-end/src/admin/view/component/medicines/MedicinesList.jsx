import React, { useState, useEffect } from "react";
import { Table, Button, Modal, Form, Input, Popconfirm } from "antd";
import { usePrescribesStore } from "../../../../store/prescribes";
import ModalCreateMedicine from "./ModalCreateMedicine";

const MedicinesList = () => {
    const [openResponsive, setopenResponsive] = useState(false);
    const [editingItem, setEditingItem] = useState(null);
    const [searchText, setSearchText] = useState("");
    const prescribes = usePrescribesStore((state) => state.Prescribes);
    const getPrescribes = usePrescribesStore((state) => state.getAll);
    const deletePrescribe = usePrescribesStore((state) => state.delete);
    const handleCloseModal = () => {
        setEditingItem(null);
        setopenResponsive(false);
    }

    useEffect(() => {
        getPrescribes();
    },[])

    const filteredPrescribes = prescribes.filter((s) =>
        s.prescribes_code?.toLowerCase().includes(searchText.toLowerCase()) ||
        s.prescribes_name?.toLowerCase().includes(searchText.toLowerCase())
    );

    const onDeletePrescribes = async(id) => {
        if (!id) {
            alert("Không có thuốc để xóa");
            return;
        }

        if (!window.confirm("Bạn có chắc muốn xóa thuốc này?")) return;

        await deletePrescribe(id);
    };

    const columns = [
        { title: "Mã thuốc", dataIndex: "prescribes_code" },
        { title: "Tên thuốc", dataIndex: "prescribes_name" },
        { title: "Giá", dataIndex: "prescribes_princes" ,
            render: (value) =>
                new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(value)
        },
        { title: "Liều dùng", dataIndex: "prescribes_dosage" },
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
                            onDeletePrescribes(record.prescribes_id);
                        }}>
                    Xóa
                </Button>
            </>
        ),
        },
    ];

    return (
        <div>
        <h2 style={{ marginBottom: 16 }}>Quản lý thuốc</h2>

        <Button
            type="primary"
            style={{ marginBottom: 16 }}
            onClick={() => {
              setEditingItem(null);
              setopenResponsive(true);
            }}
        >
            + Thêm thuốc
        </Button>
        < ModalCreateMedicine
            open={openResponsive}
            onClose={handleCloseModal}
            editData={editingItem}
        />

        <Input.Search
            placeholder="Tìm theo mã hoặc tên thuốc"
            allowClear
            style={{ width: 300, marginBottom: 16, float: 'right' }}
            onChange={(e) => setSearchText(e.target.value)}
        />

        <Table
            dataSource={filteredPrescribes}
            columns={columns}
            rowKey="prescribes_id"
            bordered
            pagination={{ pageSize: 6 }}
        />
        </div>
    );
};

export default MedicinesList;
