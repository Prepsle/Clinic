import { useState } from "react";
import Subheader from "./subheader";
import {Segmented} from "antd";
import "./Header.css";
import Menumode from "./menumode"

function Header() {
    const [count, setCount] = useState(0);
    const [paths, setPaths] = useState("dangky");
    const menus = [
        {
            key: "dangky",
            path: "/dangky",
            name: "Đăng ký"
        },
        {
            key: "khambenh",
            path: "/khambenh",
            name: "Khám bệnh"
        },
        {
            key: "cls",
            path: "/cls",
            name: "Cận lâm sàng",
        },
        {
            key: "duoc",
            path: "/duoc",
            name: "Dược",
        },
        {
            key: "thanhtoan",
            path: "/thanhtoan",
            name: "Thanh toán",
        },
    ]

    return (
        <>
        <header className=" bg-slate-200 text-black p-4 shadow-md fixed top-0 right-0 left-0 z-10">
            <div className="container mx-auto flex justify-between items-center">
            <Segmented
                block
                options={menus.map(m => ({
                    label: m.name,
                    value: m.key
                }))}
                value={paths}
                onChange={setPaths}
            />
            <nav>
                <div className="flex flex-nowrap gap-4 cursor-pointer">
                    <Menumode />
                </div>
            </nav>
            </div>
        </header>
        <Subheader paths={paths}/>
        </>
    );
}

export default Header;