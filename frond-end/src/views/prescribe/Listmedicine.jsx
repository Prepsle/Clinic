import React, { useState,useEffect } from 'react';
import axios from "axios";
import { useMedicalPrescribesStore } from "../../store/MedicalPrescribesStore";
import { Button, Flex, Modal, Switch, Table, Tag, Transfer, InputNumber } from 'antd';
import { useMedicineStore } from '../../store/MedicineStore';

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
          selections: [Table.SELECTION_ALL, Table.SELECTION_INVERT, Table.SELECTION_NONE],
        };
        return (
          <Table
            rowSelection={rowSelection}
            columns={columns}
            dataSource={filteredItems}
            size="small"
            style={{ pointerEvents: listDisabled ? 'none' : undefined }}
            onRow={({ key, disabled: itemDisabled }) => ({
              onClick: () => {
                if (itemDisabled || listDisabled) {
                  return;
                }
                onItemSelect(key, !listSelectedKeys.includes(key));
              },
            })}
          />
        );
      }}
    </Transfer>
  );
};
const filterOption = (input, item) => 
        item.title?.toLowerCase().includes(input.toLowerCase()) || item.code?.toLowerCase().includes(input.toLowerCase());

const App = ({records,prescribes}) => {
  const [open, setOpen] = useState(false);
  const [targetKeys, setTargetKeys] = useState([]);
  const [initalKeys, setInitalKeys] = useState([]);
  const [AllPrescribes, setAllPrescribes] = useState([]);
  const [targetData, setTargetData] = useState([]);
  const medicalPrescribes = useMedicalPrescribesStore((state) => state.medicalPrescribes)
  const addMedicalPrescribes = useMedicalPrescribesStore((state) => state.addMedicalPrescribes)
  const deleteMedicalPrescribes = useMedicalPrescribesStore((state) => state.deleteMedicalPrescribes)
  const Medicines = useMedicineStore((state) => state.Medicines)
  const getAll = useMedicineStore((state) => state.getAll)
  useEffect(() => {
    getAll();
  }, []);

  useEffect(() => {
    if (Medicines.length > 0) {
      const dataWithQty = Medicines.map(item => ({
        ...item,
        quantity: 1,
      }));
      setAllPrescribes(dataWithQty);
    }
  }, [Medicines]);
  const mockData = AllPrescribes.map(item => ({
    key: item.prescribes_id,
    code: item.prescribes_code,
    title: item.prescribes_name,
    prices: item.prescribes_princes,
    quantity: 1,
  }));

  const onChange = nextTargetKeys => {
    setTargetKeys(nextTargetKeys);
  };

  useEffect(() => {
    const selected = mockData.filter(item => targetKeys.includes(item.key));
    setTargetData(prev => {
      const same = JSON.stringify(prev) === JSON.stringify(selected);
      return same ? prev : selected;
    });
  }, [targetKeys]);


  useEffect(() => {
    if (records && prescribes && prescribes.length > 0) {
      const selectedIds = prescribes
        .filter(item => item.medical_records_id === records.medical_records_id)
        .map(item => item.prescribes?.prescribes_id);
      setTargetKeys(selectedIds);
      setInitalKeys(selectedIds);
    } else {
      setTargetKeys([]);
      setInitalKeys([]);
    }
  }, [prescribes,records]);

  const columns = [
    { dataIndex: 'code', title: 'Mã Thuốc' },
    { dataIndex: 'title', title: 'Tên Thuốc' },
    { dataIndex: 'prices', title: 'Giá' },
  ];

  const columns1 = [
    { dataIndex: 'code', title: 'Mã Thuốc' },
    { dataIndex: 'title', title: 'Tên Thuốc' },
    { dataIndex: 'prices', title: 'Giá' },
    {
        dataIndex: 'quantity',
        title: 'Số lượng',
        render: (_, record) => (
          <InputNumber
            min={1}
            value={record.quantity}
            controls = {false}
            onChange={(val) => {
              setAllPrescribes(prev =>
                prev.map(item =>
                  item.prescribes_id === record.key
                    ? { ...item, quantity: val }
                    : item
                )
              );
            }}
          />
        ),
    },
  ];

  const handleSave = async (medicalRecordId) => {
    const addPrescribes = targetKeys.filter(k => !initalKeys.includes(k));
    const removePrescribes = initalKeys.filter(k => !targetKeys.includes(k));

    try {
      if (addPrescribes.length > 0) {
        const selectedPrescribes = AllPrescribes
          .filter((item) => targetKeys.includes(item.prescribes_id))
          .map((item) => ({
            medical_records_id: medicalRecordId,
            prescribes_id: item.prescribes_id,
            medical_prescribes_princes: item.prescribes_princes,
            medical_prescribes_status: "Đã kê",
            medical_prescribes_quantity: item.quantity,
          }));
        addMedicalPrescribes(selectedPrescribes,medicalRecordId)
      }

      if (removePrescribes.length > 0) {
        deleteMedicalPrescribes(removePrescribes,medicalRecordId)
      }
      alert("Cập nhập thành công!")
    } catch (error) {
      alert("Cập nhập thất bại!")
    }
  };

  return (
    <Flex vertical gap="middle" align="start">
      {/* Basic */}
      <Button type="primary" onClick={() => setOpen(true)}>
        Thêm mới thuốc
      </Button>
      <Modal
        title="Thêm thuốc"
        centered
        maskClosable={false}
        open={open}
        onCancel={() => setOpen(false)}
        footer={[
            <Button type="primary" onClick={() => handleSave(records.medical_records_id)}>
                Thêm thuốc
            </Button>,
            <Button key="cancel" onClick={() => setOpen(false)}>
                Thoát
            </Button>
        ]}
        width={1000}
      >
      <TableTransfer
        dataSource={mockData}
        targetKeys={targetKeys}
        showSearch
        showSelectAll={false}
        onChange={onChange}
        filterOption={filterOption}
        leftColumns={columns}
        rightColumns={columns1}
        titles={[
          <div style={{ fontWeight: 'bold' }}>Danh sách thuốc</div>,
          <div style={{ fontWeight: 'bold' }}>Thuốc đã kê!</div>
        ]}
        locale={{
          itemsUnit: 'Loại thuốc',
          itemUnit: 'Loại thuốc',
          searchPlaceholder: 'Tìm kiếm',
        }}
      />
      </Modal>
    </Flex>
  );
};
export default App;