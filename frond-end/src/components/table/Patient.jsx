import React,{useState, useEffect} from "react";
import { usePatientStore } from "../../store/PatientStore";
import authAxios from '../../helper/authaxios';

function Patient({onSelectPatient}) {
    const [search,setSearch] = useState("");
    const patients = usePatientStore((state) => state.patients)
    const getPatients = usePatientStore((state) => state.getPatients)
    
    const filterPatient = patients.filter(
        (e)=>
            (e?.patients_id?.toString().toLowerCase() || "").includes(search.toLowerCase()) ||
            (e?.patients_name?.toLowerCase() || "").includes(search.toLowerCase())
    );

    useEffect(() => {
        getPatients()
    },[])

    const handlePatientClick = async (patient) => {
        const token = localStorage.getItem("token");
        try {
            const response = await authAxios().get(`/patients/${patient.patients_id}`);
            onSelectPatient(response.data);
        } catch (error) {
            console.error("Lỗi khi lấy thông tin bệnh nhân:", error);
        }
    };

    return (
        <>
            <div className="mx-4 w-2/5 h-max ">
                <div className="flex justify-center items-center my-4">
                    <div className="bg-neutral-100 p-4 rounded-lg shadow w-[500px]">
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
                        <div className="max-h-56 overflow-y-auto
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
                                    <th className="border border-gray-300 px-2 py-1 w-32">Mã BN</th>
                                    <th className="border border-gray-300 px-2 py-1 w-64">Tên bệnh nhân</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {filterPatient.reverse().map((patient, i) => (
                                    <tr className="hover:bg-gray-50 cursor-pointer" 
                                        key={i}
                                        onClick={() => handlePatientClick(patient)}>
                                        <td className="border border-gray-300 px-2 py-1">{patient.patients_id}</td>
                                        <td className="border border-gray-300 px-2 py-1">{patient.patients_name}</td>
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

export default Patient;