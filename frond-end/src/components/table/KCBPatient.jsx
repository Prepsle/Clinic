import React,{useState, useEffect} from "react";
import axios from "axios"
import { userMedicalStore } from "../../store/MedicalRecordStore";

function KCBPatient({onSelectRecord}) {
    const [search,setSearch] = useState("");
    const records = userMedicalStore((state) => state.medicalRecords)
    const getRecords = userMedicalStore((state) => state.getRecords)
    const getRecordByCode = userMedicalStore((state) => state.getRecordByCode)
    
    const filterPatient = (records || []).filter(
        (e) =>
            (e?.medical_records_code?.toString().toLowerCase() || "").includes(search.toLowerCase()) ||
            (e?.patients?.patients_name?.toLowerCase() || "").includes(search.toLowerCase())
    );

    useEffect(() => {
        getRecords()    
    },[])

    const handleRecordClick = async (records) => {
        const res = await getRecordByCode(records.medical_records_code);
        onSelectRecord(res);
    };

    return (
        <>
            <div className="">
                <div className="flex justify-center items-center">
                    <div className="bg-neutral-100 p-4 rounded-lg shadow">
                        <div className="flex items-center mb-3">
                            <label className="mr-2 font-semibold">Tìm kiếm:</label>
                            <input
                                type="text"
                                placeholder="Tìm kiếm bệnh nhân..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                className="flex-1 border border-gray-300 rounded px-3 py-1 focus:outline-none focus:ring-2 focus:ring-blue-400"
                            />
                        </div>
                        <div className="max-h-52 overflow-y-auto
                            [&::-webkit-scrollbar]:w-2
                            [&::-webkit-scrollbar-track]:rounded-full
                            [&::-webkit-scrollbar-track]:bg-gray-100
                            [&::-webkit-scrollbar-thumb]:rounded-full
                            [&::-webkit-scrollbar-thumb]:bg-gray-300
                            dark:[&::-webkit-scrollbar-track]:bg-neutral-300
                            dark:[&::-webkit-scrollbar-thumb]:bg-neutral-400
                            rounded-lg border border-gray-300">
                            <table className="border-collapse border border-gray-400 w-full text-left">
                                <thead className="bg-blue-100 sticky top-0">
                                    <tr>
                                    <th className="border border-gray-300 px-2 py-1 w-32">Mã KCB</th>
                                    <th className="border border-gray-300 px-2 py-1 w-64">Tên bệnh nhân</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {filterPatient.reverse().map((records, i) => (
                                    <tr className="hover:bg-gray-50 cursor-pointer" 
                                        key={i}
                                        onClick={() => handleRecordClick(records)}>
                                        <td className="border border-gray-300 px-2 py-1">{records.medical_records_code}</td>
                                        <td className="border border-gray-300 px-2 py-1">{records.patients?.patients_name}</td>
                                    </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

export default KCBPatient;