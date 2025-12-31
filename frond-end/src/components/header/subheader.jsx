import React from "react";
import { NavLink } from "react-router-dom";
import {
    UserCircleIcon,
    ClipboardDocumentListIcon,
    CalendarDaysIcon,
    BookOpenIcon,
    BeakerIcon,
    PhotoIcon,
    ArchiveBoxIcon,
    CreditCardIcon,
    ClipboardDocumentCheckIcon,
    ClockIcon,
} from "@heroicons/react/24/outline";

function Subheader({ paths }) {
    const menuCon = {
    dangky: [
        { path: "/home", name: "Đăng ký KCB", icon: ClipboardDocumentListIcon },
        { path: "/lichsu", name: "Lịch sử KCB", icon: BookOpenIcon },
    ],

    khambenh: [
        { path: "/home/khambenh", name: "Khám bệnh", icon: UserCircleIcon },
        //{ path: "/home/henkham", name: "Hẹn tái khám", icon: CalendarDaysIcon },
        { path: "/home/kethuoc", name: "Kê đơn thuốc", icon: ClipboardDocumentListIcon },
        //{ path: "/lichsu", name: "Lịch sử KCB", icon: BookOpenIcon },
    ],
    cls: [
        { path: "/home/xetnghiem", name: "Xét nghiệm", icon: BeakerIcon },
        { path: "/home/chuandoanhinhanh", name: "Chuẩn đoán", icon: PhotoIcon },
    ],
    duoc: [
        {path: "/home/khothuoc", name: "Kho thuốc", icon: ArchiveBoxIcon}
    ],
    thanhtoan: [
        {path: "/home/thanhtoan", name: "Thanh toán", icon: CreditCardIcon},
        //{path: "/home/lichsuthanhtoan", name: `Lịch sử thanh toán`, icon: ClipboardDocumentCheckIcon},
        {path: "/home/chuathanhtoan", name: `Chưa thanh toán`, icon: ClockIcon}
    ],
    };

    return (
        <header className="bg-stone-100 text-black h-24 p-4 shadow-md fixed top-14 right-0 left-0 z-10">
        <div className="container mx-auto flex justify-start items-center">
            <nav>
            <ul className="grid grid-flow-col auto-cols-max gap-6">
                {(menuCon[paths] || []).map((item, index) => {
                const Icon = item.icon;
                return (
                    <li key={index}>
                        <NavLink
                            to={item.path}
                            className={({ isActive }) =>
                                `flex flex-col items-center px-3 py-2 rounded-lg transition ${
                                isActive ? "bg-gray-200 text-gray-900" : "hover:bg-gray-200"
                                }`
                            }
                        >
                        <Icon className="w-6 h-6 text-gray-600 mb-1" />
                        <span className="text-sm font-medium">{item.name}</span>
                        </NavLink>
                    </li>
                );
                })}
            </ul>
            </nav>
        </div>
        </header>
    );
}
export default Subheader;
