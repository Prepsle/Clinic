import React, { useState, useEffect } from "react";
import { Table, Button, Modal, Form, Input, Popconfirm } from "antd";
import { useUserStore } from "../../store/UserStore";
import ModalCreateUsers from "./component/ModalCreateUsers"

const User = () => {
    const [openResponsive, setopenResponsive] = useState(false);
    const [editingItem, setEditingItem] = useState(null);
    const [searchText, setSearchText] = useState("");
    const users = useUserStore((state) => state.users)
    const getUsers = useUserStore((state) => state.getUsers)
    const deleteUser = useUserStore((state) => state.deleteUser)
    const handleCloseModal = () => {
        setEditingItem(null);
        setopenResponsive(false);
    }

    useEffect(() => {
        getUsers();
    },[])

    const filteredUsers = users.filter((s) =>
        String(s.users_id).includes(searchText) ||
        s.users_name?.toLowerCase().includes(searchText.toLowerCase())
    );


    const columns = [
        { title: "Mã nhân viên", dataIndex: "users_id" },
        { title: "Tên nhân viên", dataIndex: "users_name" },
        { title: "Số điện thoại", dataIndex: "users_phone" },
        { title: "Chức vụ", dataIndex: "users_role" },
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
                            onDeleteUser(record.users_id)
                        }}>
                    Xóa
                </Button>
            </>
        ),
        },
    ];

    const onDeleteUser = async(id) => {
        if (!id) {
            alert("Không có nhân viên để xóa");
            return;
        }

        if (!window.confirm("Bạn có chắc muốn xóa nhân viên này?")) return;

        await deleteUser(id);
        reset()
    };
    return (
        <div>
        <h2 style={{ marginBottom: 16 }}>Quản lý Nhân viên</h2>

        <Button
            type="primary"
            style={{ marginBottom: 16 }}
            onClick={() => {
              setEditingItem(null);
              setopenResponsive(true);
            }}
        >
            + Thêm nhân viên
        </Button>
        <ModalCreateUsers
            open={openResponsive}
            onClose={handleCloseModal}
            editData={editingItem}
        />
        
        <Input.Search
            placeholder="Tìm theo mã hoặc tên nhân viên"
            allowClear
            style={{ width: 300, marginBottom: 16, float: 'right' }}
            onChange={(e) => setSearchText(e.target.value)}
        />

        <Table
            dataSource={filteredUsers}
            columns={columns}
            rowKey="id"
            bordered
            pagination={{ pageSize: 6 }}
        />
        </div>
    );
};

export default User;
