import React, { useEffect, useState } from 'react';
import { Drawer, Tabs, Tag } from 'antd';
import { usePatientStore } from '../../store/PatientStore';

const { TabPane } = Tabs;

function Call_patient({ open, setOpen }) {
    const patientsByDate = usePatientStore((state) => state.patientsByDate);
    const getPatientsByDate = usePatientStore((state) => state.getPatientsByDate);
    const [pendingPatients, setPendingPatients] = useState([]);
    const [calledPatients, setCalledPatients] = useState([]);

    useEffect(() => {
        if (open) {
            getPatientsByDate(new Date().toISOString().split("T")[0]);
        }
    }, [open]);
   
    useEffect(() => {
        setPendingPatients(patientsByDate);
    }, [patientsByDate]);

    const speak = (name) => {
        window.speechSynthesis.cancel();
        const msg = new SpeechSynthesisUtterance(
            `Mời bệnh nhân ${name} vào phòng khám`
        );
        msg.lang = 'vi-VN';
        window.speechSynthesis.speak(msg);
    };

    const callPatient = (patient) => {
        speak(patient.patients_name);

        setPendingPatients((prev) =>
            prev.filter((p) => p.patients_id !== patient.patients_id)
        );

        setCalledPatients((prev) => [patient, ...prev]);
    };

    const recallPatient = (patient) => {
        speak(patient.patients_name);
    };

    const renderTable = (data, isCalled = false) => (
        <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-gray-100">
                <tr>
                    <th className="border p-2 w-24 text-center">Mã BN</th>
                    <th className="border p-2">Tên bệnh nhân</th>
                    <th className="border p-2 text-center">
                        {isCalled ? 'Gọi lại' : 'Gọi'}
                    </th>
                </tr>
            </thead>
            <tbody>
                {data.length === 0 ? (
                    <tr>
                        <td colSpan={3} className="p-4 text-center text-gray-500">
                            Không có bệnh nhân
                        </td>
                    </tr>
                ) : (
                    data.map((item) => (
                        <tr key={item.patients_id} className="hover:bg-gray-50">
                            <td className="border p-2 text-center">
                                {item.patients_id}
                            </td>
                            <td className="border p-2">
                                {item.patients_name}
                            </td>
                            <td className="border p-2 text-center">
                                {isCalled ? (
                                    <button
                                        className="px-3 py-1 bg-orange-500 text-white rounded hover:bg-orange-600"
                                        onClick={() => recallPatient(item)}
                                    >
                                        🔁 Gọi lại
                                    </button>
                                ) : (
                                    <button
                                        className="px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700"
                                        onClick={() => callPatient(item)}
                                    >
                                        🔊 Gọi
                                    </button>
                                )}
                            </td>
                        </tr>
                    ))
                )}
            </tbody>
        </table>
    );

    return (
        <Drawer
            mask={false}
            title={<span className="text-lg font-semibold">📢 Gọi bệnh nhân</span>}
            placement="right"
            width={480}
            open={open}
            onClose={() => setOpen(false)}
        >
            <Tabs defaultActiveKey="1">
                <TabPane
                    tab={
                        <span>
                            Chưa gọi{' '}
                            <Tag color="blue">{pendingPatients.length}</Tag>
                        </span>
                    }
                    key="1"
                >
                    {renderTable(pendingPatients)}
                </TabPane>

                <TabPane
                    tab={
                        <span>
                            Đã gọi{' '}
                            <Tag color="green">{calledPatients.length}</Tag>
                        </span>
                    }
                    key="2"
                >
                    {renderTable(calledPatients, true)}
                </TabPane>
            </Tabs>
        </Drawer>
    );
}

export default Call_patient;
