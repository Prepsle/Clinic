import React, { useState } from 'react';
import { Button, Flex, Modal } from 'antd';
import Prescribes from '../../prescribe/Prescribes';
const ModalPrescribes = ({records}) => {
  const [open, setOpen] = useState(false);
  const [openResponsive, setOpenResponsive] = useState(false);
  return (
    <Flex vertical gap="middle" align="flex-start">
      <Button className='bg-blue-500 text-white w-28 h-11 text-sm rounded hover:bg-blue-600' type="primary" onClick={() => setOpenResponsive(true)}>
        Kê đơn thuốc
      </Button>
      <Modal
        title="Kê thuốc"
        centered
        maskClosable={false}
        open={openResponsive}
        onOk={() => setOpenResponsive(false)}
        onCancel={() => setOpenResponsive(false)}
        width="100%"
      >
        <div>
            <Prescribes records={records}/>
        </div>
      </Modal>
    </Flex>
  );
};
export default ModalPrescribes;