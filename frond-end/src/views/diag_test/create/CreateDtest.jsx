import React, { useState } from 'react';
import { Button, Flex, Modal, Space, Switch, Table } from 'antd';

    // TODO: table-andt tree-datas
    const columns = [
        {
            title: 'Tên chỉ số',
            dataIndex: 'name',
            key: 'name',
            render: (text, record) => {
                //TODO: Nếu có children => là cha -> in đậm
                return record.children ? <strong>{text}</strong> : text;
            },
        },
        {
            title: 'Trị số bình thường',
            dataIndex: 'normal',
            key: 'normal',
            width: '30%',
        },
    ];
    const data = [
        {
            key: 1,
            name: 'Xét nghiệm máu',
            normal: '',
            children: [
            { key: 11, name: 'Hồng cầu (RBC)', normal: '4.5 – 5.5 triệu/µl', unit: 'triệu/µl' },
            { key: 12, name: 'Bạch cầu (WBC)', normal: '4.0 – 10.0 G/L', unit: 'G/L' },
            { key: 13, name: 'Hemoglobin (Hb)', normal: '13 – 17 g/dl', unit: 'g/dl' },
            { key: 14, name: 'Hematocrit (Hct)', normal: '40 – 50 %', unit: '%' },
            { key: 15, name: 'Tiểu cầu (PLT)', normal: '150 – 450 G/L', unit: 'G/L' },
            { key: 16, name: 'MCV (Thể tích trung bình HC)', normal: '80 – 95 fl', unit: 'fl' },
            { key: 17, name: 'MCH (Lượng Hb trung bình HC)', normal: '27 – 32 pg', unit: 'pg' },
            { key: 18, name: 'MCHC (Nồng độ Hb trung bình HC)', normal: '32 – 36 g/dl', unit: 'g/dl' },
            { key: 19, name: 'Neutrophils', normal: '40 – 75 %', unit: '%' },
            { key: 20, name: 'Lymphocytes', normal: '20 – 45 %', unit: '%' },
            ],
        },
        {
            key: 2,
            name: 'Xét nghiệm nước tiểu',
            normal: '',
            children: [
            { key: 21, name: 'Màu sắc', normal: 'Vàng nhạt', unit: '' },
            { key: 22, name: 'pH', normal: '4.5 – 8.0', unit: '' },
            { key: 23, name: 'Tỷ trọng (Specific Gravity)', normal: '1.005 – 1.030', unit: '' },
            { key: 24, name: 'Protein', normal: 'Âm tính', unit: '' },
            { key: 25, name: 'Glucose', normal: 'Âm tính', unit: '' },
            { key: 26, name: 'Ketone', normal: 'Âm tính', unit: '' },
            { key: 27, name: 'Bạch cầu (Leukocyte esterase)', normal: 'Âm tính', unit: '' },
            { key: 28, name: 'Hồng cầu (Blood)', normal: 'Âm tính', unit: '' },
            ],
        },
    ];

    const rowSelection = {
        onChange: (selectedRowKeys, selectedRows) => {
            console.log(`selectedRowKeys: ${selectedRowKeys}`, 'selectedRows: ', selectedRows);
        },
        onSelect: (record, selected, selectedRows) => {
            console.log(record, selected, selectedRows);
        },
        onSelectAll: (selected, selectedRows, changeRows) => {
            console.log(selected, selectedRows, changeRows);
        },
    };

function CreateDtest() {
    const [openResponsive, setOpenResponsive] = useState(false);
    const [checkStrictly, setCheckStrictly] = useState(false);
    return (
        <>
            <Flex vertical gap="middle" align="flex-start">
                <Button className="my-4 px-4 py-2 h-[35px] bg-blue-600 text-white font-medium rounded-lg shadow hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-400"
                    type="primary" onClick={() => setOpenResponsive(true)}>
                    Thêm
                </Button>
                <Modal
                    title="Thêm xét nghiệm"
                    centered
                    open={openResponsive}
                    onCancel={() => setOpenResponsive(false)}
                    footer={[
                        <Button key="ok" type="primary" onClick={() => console.log()}>
                            Thêm
                        </Button>,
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
                >
                    <Table
                        columns={columns}
                        rowSelection={{ ...rowSelection, checkStrictly }}
                        dataSource={data}
                        //TODO: tắt phân trang của table antd
                        pagination={false}
                    />
                </Modal>
            </Flex>
        </>
    );
}

export default CreateDtest;