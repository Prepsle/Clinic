import React, { useEffect, useState } from 'react';
import { Flex, Table, Transfer, Button } from 'antd';
import axios from 'axios';
import {useMedicalServiceStore} from "../../../store/MedicalServiceStore"
import authAxios from '../../../helper/authaxios';

const TableTransfer = props => {
  const { leftColumns, rightColumns, ...restProps } = props;
  return (
    <Transfer style={{ width: '100%' }} {...restProps}>
      {({
        direction,
        filteredItems,
        onItemSelect,
        onItemSelectAll,
        selectedKeys: listSelectedKeys,
        disabled: listDisabled,
      }) => {
        const columns = direction === 'left' ? leftColumns : rightColumns;
        const rowSelection = {
          getCheckboxProps: () => ({ disabled: listDisabled }),
          onChange(selectedRowKeys) {
            onItemSelectAll(selectedRowKeys, 'replace');
          },
          selectedRowKeys: listSelectedKeys,
        };
        return (
          <Table
            rowSelection={rowSelection}
            columns={columns}
            dataSource={filteredItems}
            size="small"
            pagination={false}
            scroll={{ y: 250 }}
            style={{ pointerEvents: listDisabled ? 'none' : undefined }}
            onRow={({ key, disabled: itemDisabled }) => ({
              onClick: () => {
                if (itemDisabled || listDisabled) return;
                onItemSelect(key, !listSelectedKeys.includes(key));
              },
            })}
          />
        );
      }}
    </Transfer>
  );
};

const columns = [
  { dataIndex: 'code', title: 'Mã DV' },
  { dataIndex: 'title', title: 'Tên DV' },
  { dataIndex: 'prices', title: 'Giá' },
];

const filterOption = (input, item) =>
  item.code?.toLowerCase().includes(input.toLowerCase()) ||
  item.title?.toLowerCase().includes(input.toLowerCase());

const ChooseServices = ({ services,records }) => {
  const [targetKeys, setTargetKeys] = useState([]);
  const [initalKeys, setInitalKeys] = useState([]);
  const [allServices, setAllServices] = useState([]);
  const [disabled, setDisabled] = useState(false);
  const deleteMedicalServices = useMedicalServiceStore((state) => state.deleteMedicalServices)
  const addMedicalServices = useMedicalServiceStore((state) => state.addMedicalServices)

  useEffect(() => {
    const getServices = async () => {
      try {
        const res = await authAxios().get(`/services`);
        setAllServices(res.data);
      } catch (error) {
        console.error("Lỗi khi lấy dữ liệu:", error);
      }
    };
    getServices();
  }, []);

  // 🔹 Khi prop `services` thay đổi
  useEffect(() => {
  if (records && services && services.length > 0) {
    const selectedIds = services
      .filter(item => item.medical_records_id === records.medical_records_id)
      .map(item => item.services?.services_id);
    setTargetKeys(selectedIds);
    setInitalKeys(selectedIds);
  } else {
    setTargetKeys([]);
    setInitalKeys([]);
  }
  }, [services,records]);

  const mockData = allServices.map(item => ({
    key: item.services_id,
    code: item.services_code,
    title: item.services_name,
    prices: item.services_prices,
  }));

  const handleChange = nextTargetKeys => {
    setTargetKeys(nextTargetKeys);
  };

  const handleSave = async (medicalRecordId) => {
    const addServices = targetKeys.filter(k => !initalKeys.includes(k));
    const removeServices = initalKeys.filter(k => !targetKeys.includes(k));

    try {
      if (addServices.length > 0) {
        await addMedicalServices(addServices,allServices,targetKeys,medicalRecordId)
      }

      if (removeServices.length > 0) {
        await deleteMedicalServices(removeServices,medicalRecordId)
      }
      alert("Cập nhập thành công!")
    } catch (error) {
      alert("Cập nhập thất bại!")
    }
  };

  return (
    <Flex align="end" gap="middle" vertical>
      <TableTransfer
        dataSource={mockData}
        targetKeys={targetKeys}
        disabled={disabled}
        showSearch
        showSelectAll={false}
        onChange={handleChange}
        filterOption={filterOption}
        leftColumns={columns}
        rightColumns={columns}
        titles={[
          <div style={{ fontWeight: 'bold' }}>Danh sách dịch vụ</div>,
          <div style={{ fontWeight: 'bold' }}>Dịch vụ đã kê</div>
        ]}
        locale={{
          itemsUnit: 'dịch vụ',
          itemUnit: 'dịch vụ',
          searchPlaceholder: 'Tìm kiếm',
        }}
      />
      <Button 
        type="primary" 
        onClick={() => handleSave(records.medical_records_id)}
      >
        Thêm dịch vụ
      </Button>
    </Flex>
  );
};

export default ChooseServices;
