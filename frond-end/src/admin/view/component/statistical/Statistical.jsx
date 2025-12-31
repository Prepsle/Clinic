import React, { useEffect } from 'react';
import { Table, Button } from 'antd';
import { EyeOutlined } from '@ant-design/icons';
import { createStyles } from 'antd-style';
import { usePaymentStore } from '../../../../store/PaymentStore';
const useStyle = createStyles(({ css, token }) => {
  const { antCls } = token;
  return {
    customTable: css`
      ${antCls}-table {
        ${antCls}-table-container {
          ${antCls}-table-body,
          ${antCls}-table-content {
            scrollbar-width: thin;
            scrollbar-color: #eaeaea transparent;
            scrollbar-gutter: stable;
          }
        }
      }
    `,
  };
});
const columns = [
  {
    title: 'Mã BN',
    width: 120,
    dataIndex: ['medicalrecords', 'patients_id'],
    key: 'patients_id',
    fixed: 'left',
  },
  {
    title: 'Tên BN',
    width: 180,
    dataIndex: ['medicalrecords', 'patients', 'patients_name'], 
    key: 'patients_name',
    fixed: 'left',
  },
  {
    title: 'Mã KCB',
    dataIndex: ['medicalrecords', 'medical_records_code'],
    key: 'records_code',
    width: 150,
  },
  {
    title: 'Ngày thanh toán',
    dataIndex: 'create_at',
    key: 'create_at',
    width: 180,
    render: (text) => new Date(text).toLocaleString('vi-VN'),
  },
  {
    title: 'Phương thức',
    dataIndex: 'payments_method',
    key: 'payments_method',
    width: 150,
  },
  {
    title: 'Tổng tiền',
    dataIndex: 'total_amount',
    key: 'total_amount',
    width: 150,
    render: (value) => `${Number(value).toLocaleString()} đ`, 
  },
  {
    title: 'Thao tác',
    key: 'operation',
    fixed: 'right',
    width: 120,
    render: (_, record) => (
        <Button 
        type="primary" 
        size="small"
        icon={<EyeOutlined />}
        onClick={() => console.log('Xem chi tiết thanh toán', record.payments_id)}
        style={{ borderRadius: '4px' }}
        >
        Chi tiết
        </Button>
    ),
 },
];

const App = () => {
    const GetAll = usePaymentStore((state) => state.GetAll);
    const payments = usePaymentStore((state) => state.payments);

    useEffect(() => {
        GetAll();
    }, []);
    const { styles } = useStyle();
    return (
        <div style={{ width: '100%', overflow: 'hidden' }}>
            <h1 className="text-xl font-bold text-start mb-6">Danh sách bệnh nhân đã hoàn tất thanh toán</h1>
            <Table
                rowKey={(record) => record.payments_id}
                className={styles.customTable}
                columns={columns}
                dataSource={payments}
                scroll={{ x: 'max-content', y: 400 }} 
            />
        </div>
    );
    };
export default App;