import {useState} from "react";
import DatePicker,{ registerLocale }  from "react-datepicker";
import vi from "date-fns/locale/vi";
registerLocale("vi", vi);


import "react-datepicker/dist/react-datepicker.css";
import Patient from "../../components/table/Patient";

function Appointment() {
    const [selectedDate, setSelectedDate] = useState(new Date());
    return (
        <>
            <div className="flex ">
                <div className="mx-4 w-3/5 h-max flex flex-col">
                    <div className="bg-neutral-100 rounded-2xl shadow-lg justify-between">
                        <div className="mt-4 mx-4 font-semibold">
                            Đăng ký hẹn tái khám
                        </div>
                        <div className="mt-4 grid grid-cols-2 gap-4">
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
                                <label className="mt-1 ml-4 w-32" htmlFor="Số CCCD:">Số CCCD:</label>
                                <input className="ml-2 w-60 p-1 pl-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" type="text"/>
                            </div>
                        </div>
                    </div>
                    <div className="bg-neutral-100 mt-4 rounded-2xl shadow-lg justify-between h-max">
                        <div className="mt-4 grid grid-cols-2 gap-4">
                            <div className="flex mb-3">
                                <label className="mt-1 ml-4 w-32" htmlFor="Lý do tái khám:">Lý do tái khám:</label>
                                <input className="ml-2 w-60 p-1 pl-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" type="text"/>
                            </div>
                            <div className="flex mb-3">
                                <label className="mt-1 ml-4 w-32" htmlFor="Phòng khám:">Phòng khám:</label>
                                <select
                                    id="phongdk"
                                    className="ml-2 w-60 p-1 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                >
                                    <option value="">-- Chọn phòng --</option>
                                    <option value="pk1">Phòng khám 1</option>
                                    <option value="pk2">Phòng khám 2</option>
                                    <option value="pk3">Phòng khám 3</option>
                                </select>
                            </div>
                            <div className="flex mb-3">
                                <label className="mt-1 ml-4 w-32" htmlFor="Bác sĩ phụ trách:">Bác sĩ phụ trách:</label>
                                <input className="ml-2 w-60 p-1 pl-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" type="text"/>
                            </div>
                            <div className="flex mb-3">
                                <label className="mt-1 ml-4 w-32" htmlFor="Ngày & giờ tái khám:">Ngày tái khám:</label>
                                <DatePicker
                                    className="ml-2 w-60 p-1 pl-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    selected={selectedDate}
                                    onChange={(date) => setSelectedDate(date)}
                                    minDate={new Date()}
                                    locale="vi"
                                    timeInputLabel="Giờ:"
                                    dateFormat="MM/dd/yyyy HH:mm"
                                    showTimeInput
                                />
                            </div>
                        </div>
                        <div className="px-10 pb-4 col-span-full flex justify-end">
                            <button className="bg-blue-500 text-white w-20 py-2 rounded hover:bg-blue-600">
                                Lưu
                            </button>
                        </div>
                    </div>
                </div>
                <Patient />
            </div>
            <div className="bg-neutral-100 m-4 p-4 rounded-2xl shadow-lg">
                <div className="max-h-52 overflow-y-auto
                    [&::-webkit-scrollbar]:w-2
                    [&::-webkit-scrollbar-track]:rounded-full
                    [&::-webkit-scrollbar-track]:bg-gray-100
                    [&::-webkit-scrollbar-thumb]:rounded-full
                    [&::-webkit-scrollbar-thumb]:bg-gray-300
                    dark:[&::-webkit-scrollbar-track]:bg-neutral-700
                    dark:[&::-webkit-scrollbar-thumb]:bg-neutral-500
                    rounded-lg border border-gray-300">
                    <table className="w-full border border-gray-300 rounded-lg">
                        <thead className="bg-blue-100 sticky top-0">
                            <tr>
                                <th className="border border-gray-300 px-3 py-2 w-12">
                                    <input type="checkbox" />
                                </th>
                                <th className="border border-gray-300 px-3 py-2">Mã KCB</th>
                                <th className="border border-gray-300 px-3 py-2">Tên bệnh nhân</th>
                                <th className="border border-gray-300 px-3 py-2">Lý do</th>
                                <th className="border border-gray-300 px-3 py-2">Phòng khám</th>
                                <th className="border border-gray-300 px-3 py-2">Bác sĩ phụ trách</th>
                                <th className="border border-gray-300 px-3 py-2">Ngày tái khám</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td className="border px-3 py-2 text-center">
                                    <input type="checkbox" />
                                </td>
                                <td className="border px-3 py-2">KCB001</td>
                                <td className="border px-3 py-2">Nguyễn Văn A</td>
                                <td className="border px-3 py-2">Theo dõi huyết áp</td>
                                <td className="border px-3 py-2">Phòng 101</td>
                                <td className="border px-3 py-2">BS. Trần Văn B</td>
                                <td className="border px-3 py-2">25/08/2025</td>
                            </tr>
                            <tr>
                                <td className="border px-3 py-2 text-center">
                                    <input type="checkbox" />
                                </td>
                                <td className="border px-3 py-2">KCB002</td>
                                <td className="border px-3 py-2">Trần Thị B</td>
                                <td className="border px-3 py-2">Khám định kỳ</td>
                                <td className="border px-3 py-2">Phòng 203</td>
                                <td className="border px-3 py-2">BS. Lê Văn C</td>
                                <td className="border px-3 py-2">28/08/2025</td>
                            </tr>
                            <tr>
                                <td className="border px-3 py-2 text-center">
                                    <input type="checkbox" />
                                </td>
                                <td className="border px-3 py-2">KCB003</td>
                                <td className="border px-3 py-2">Lê Văn C</td>
                                <td className="border px-3 py-2">Tái khám sau phẫu thuật</td>
                                <td className="border px-3 py-2">Phòng 305</td>
                                <td className="border px-3 py-2">BS. Nguyễn Thị D</td>
                                <td className="border px-3 py-2">30/08/2025</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <div className="py-2 gap-4 flex justify-end">
                    <button className="bg-blue-500 text-white w-24 py-2 rounded hover:bg-blue-600">
                        Xóa
                    </button>
                </div>
            </div>
        </>
    );
}

export default Appointment;