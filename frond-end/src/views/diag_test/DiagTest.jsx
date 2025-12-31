import {useState} from "react";
import DatePicker,{ registerLocale }  from "react-datepicker";
import vi from "date-fns/locale/vi";
registerLocale("vi", vi);

import "react-datepicker/dist/react-datepicker.css";
import CreateDtest from "./create/CreateDtest";

function DiagTest() {
    const [search,setSearch] = useState("");
            const patient = [
            { code: "BN01", name: "Indianapolis" },
            { code: "2000254", name: "Ohio" },
            { code: "5655", name: "Michigan" },
            { code: "1588", name: "Michigan" },
            { code: "200254", name: "Detroit" },
            { code: "200254", name: "Detroit" },
            { code: "200254", name: "Detroit" },
            { code: "200254", name: "Detroit" },
            { code: "200254", name: "Detroit" },
            { code: "200254", name: "Detroit" },
            { code: "200254", name: "Detroit" },
            { code: "200254", name: "Detroit" },
            { code: "200254", name: "Detroit" },
            ];
            const filterPatient = patient.filter(
                (e)=>
                    e.code.toLowerCase().includes(search.toLowerCase()) ||
                    e.name.toLowerCase().includes(search.toLowerCase())
            );
        
        const [selectedDate, setSelectedDate] = useState(new Date());
    return (
        <>
            <div className="flex">
                <div className="bg-neutral-100 mx-4 rounded-2xl shadow-lg w-full h-max flex flex-col justify-between">
                    <div className="mt-4 mx-4 font-semibold">
                        Kê đơn thuốc
                    </div>
                    <form className="grid grid-cols-3 gap-4 mt-3">
                        <div className="flex mb-3">
                            <label className="mt-1 ml-4 w-32" htmlFor="Mã xét nghiệm:">Mã xét nghiệm:</label>
                            <input className="ml-2 w-60 p-1 pl-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" type="text"/>
                        </div>
                        <div className="flex mb-3">
                            <label className="mt-1 ml-4 w-32" htmlFor="Ngày:">Ngày:</label>
                            <input className="ml-2 w-60 p-1 pl-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" type="text"/>
                        </div>
                        <div className="flex mb-3">
                            <label className="mt-1 ml-4 w-32" htmlFor="Mã khám bênh:">Mã KCB:</label>
                            <input className="ml-2 w-60 p-1 pl-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" type="text"/>
                        </div>
                        <div className="flex mb-3">
                            <label className="mt-1 ml-4 w-32" htmlFor="Mã bệnh nhân:">Mã BN:</label>
                            <input className="ml-2 w-60 p-1 pl-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" type="text"/>
                        </div>
                        <div className="flex mb-3">
                            <label className="mt-1 ml-4 w-32" htmlFor="Tên bệnh nhân:">Tên bệnh nhân:</label>
                            <input className="ml-2 w-60 p-1 pl-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" type="text"/>
                        </div>
                        <div className="flex mb-3">
                            <label className="mt-1 ml-4 w-32" htmlFor="Giới tính:">Giới tính:</label>
                            <input className="ml-2 w-60 p-1 pl-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" type="text"/>
                        </div>
                        <div className="flex mb-3">
                            <label className="mt-1 ml-4 w-32" htmlFor="Ngày sinh:">Ngày sinh:</label>
                            <input className="ml-2 w-60 p-1 pl-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" type="text"/>
                        </div>
                        <div className="flex mb-3">
                            <label className="mt-1 ml-4 w-32" htmlFor="Bác sĩ chỉ định:">Bác sĩ chỉ định:</label>
                            <input className="ml-2 w-60 p-1 pl-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" type="text"/>
                        </div>
                        <div className="flex mb-3">
                            <label className="mt-1 ml-4 w-32" htmlFor="KTV thực hiện:">KTV thực hiện:</label>
                            <input className="ml-2 w-60 p-1 pl-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" type="text"/>
                        </div>
                    </form>
                </div>
            </div>
            <div className="flex flex-row">
                <div className="bg-neutral-100 mx-4 mt-4 rounded-2xl shadow-lg w-1/4 h-96 ">
                    <div className="flex justify-center items-center my-2.5">
                        <div className="bg-neutral-100 p-4 rounded-lg shadow w-[500px]">
                            <div className="flex items-center mb-2">
                                <label className="mr-2 font-semibold">Tìm kiếm:</label>
                                <input
                                    type="text"
                                    placeholder="Tìm kiếm bệnh nhân..."
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                    className="flex-1 border border-gray-300 rounded px-3 py-1 focus:outline-none focus:ring-2 focus:ring-blue-400"
                                />
                            </div>
                            <div className="max-h-72 overflow-y-auto
                                [&::-webkit-scrollbar]:w-2
                                [&::-webkit-scrollbar-track]:rounded-full
                                [&::-webkit-scrollbar-track]:bg-gray-100
                                [&::-webkit-scrollbar-thumb]:rounded-full
                                [&::-webkit-scrollbar-thumb]:bg-gray-300
                                dark:[&::-webkit-scrollbar-track]:bg-neutral-700
                                dark:[&::-webkit-scrollbar-thumb]:bg-neutral-500
                                rounded-lg border border-gray-300">
                                <table className="border-collapse border border-gray-400 w-full text-left">
                                    <thead className="bg-blue-100 sticky top-0 z-10">
                                        <tr>
                                        <th className="border border-gray-300 px-2 py-1 w-32">Mã KCB</th>
                                        <th className="border border-gray-300 px-2 py-1 w-64">Tên bệnh nhân</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {filterPatient.map((s, i) => (
                                        <tr className="hover:bg-gray-50" key={i}>
                                            <td className="border border-gray-300 px-2 py-1">{s.code}</td>
                                            <td className="border border-gray-300 px-2 py-1">{s.name}</td>
                                        </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="w-3/4 bg-neutral-100 mx-4 mt-4 rounded-2xl shadow-lg h-96">
                    <div className="h-80 overflow-y-auto
                        [&::-webkit-scrollbar]:w-2
                        [&::-webkit-scrollbar-track]:rounded-full
                        [&::-webkit-scrollbar-track]:bg-gray-100
                        [&::-webkit-scrollbar-thumb]:rounded-full
                        [&::-webkit-scrollbar-thumb]:bg-gray-300
                        dark:[&::-webkit-scrollbar-track]:bg-neutral-700
                        dark:[&::-webkit-scrollbar-thumb]:bg-neutral-500
                        rounded-lg border border-gray-300">
                        <table className="table-fixed border-collapse border border-gray-400 w-full text-left">
                            <thead className="bg-blue-100 sticky top-0 z-10">
                                <tr>
                                    <th className="border border-gray-300 px-2 py-1 w-[40px] text-center">
                                        <input type="checkbox" className="w-4 h-4" />
                                    </th>
                                    <th className="border border-gray-300 px-2 py-1 min-w-[900px]">Tên chỉ số</th>
                                    <th className="border border-gray-300 px-2 py-1 min-w-[250px]">Trị số bình thường</th>
                                    <th className="border border-gray-300 px-2 py-1 min-w-[80px]">Kết quả</th>
                                    <th className="border border-gray-300 px-2 py-1 min-w-[120px]">Khoa chỉ định</th>
                                    <th className="border border-gray-300 px-2 py-1 min-w-[120px]">Ngày chỉ định</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr className="hover:bg-gray-50">
                                    <td className="border px-3 py-2 text-center">
                                        <input type="checkbox" />
                                    </td>
                                    <td className="border border-gray-300 px-2 py-1">Công thức máu</td>
                                    <td className="border border-gray-300 px-2 py-1">WBC: 4–10 G/L</td>
                                    <td className="border border-gray-300 px-2 py-1">
                                        <input 
                                            type="text" 
                                            className="w-full px-2 py-1 border border-gray-300 rounded"
                                            placeholder="Nhập kết quả"
                                        />
                                    </td>
                                    <td className="border border-gray-300 px-2 py-1">
                                        <select
                                            id="phongdk"
                                            className="w-full px-2 py-1 border border-gray-300 rounded"
                                        >
                                            <option value="">-- Chọn phòng --</option>
                                            <option value="pk1">Phòng khám 1</option>
                                            <option value="pk2">Phòng khám 2</option>
                                            <option value="pk3">Phòng khám 3</option>
                                        </select>
                                    </td>
                                    <td className="border border-gray-300 px-2 py-1">
                                        <DatePicker
                                            className="w-full px-2 py-1 border border-gray-300 rounded"
                                            selected={selectedDate}
                                            onChange={(date) => setSelectedDate(date)}
                                            minDate={new Date()}
                                            locale="vi"
                                            dateFormat="MM/dd/yyyy"
                                            showTimeInput
                                        />
                                    </td>
                                </tr>

                                <tr className="hover:bg-gray-50">
                                    <td className="border px-3 py-2 text-center">
                                        <input type="checkbox" />
                                    </td>
                                    <td className="border border-gray-300 px-2 py-1">Đường huyết</td>
                                    <td className="border border-gray-300 px-2 py-1">3.9–6.1 mmol/L</td>
                                    <td className="border border-gray-300 px-2 py-1">6.3</td>
                                    <td className="border border-gray-300 px-2 py-1">Nội tiết</td>
                                    <td className="border border-gray-300 px-2 py-1">21/08/2025</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                    <div className="flex justify-end">
                        <CreateDtest />
                        <button class="m-4 px-4 py-2 bg-blue-600 text-white font-medium rounded-lg shadow hover:bg-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-400">
                            Lưu
                        </button>
                        <button class="my-4 mr-2 px-4 py-2 bg-red-600 text-white font-medium rounded-lg shadow hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-blue-400">
                            Xóa
                        </button>
                    </div>
                </div>
            </div>
        </>
    );
}

export default DiagTest;