import React from "react";
import { Route,Routes,Link } from "react-router-dom";
import { BrowserRouter as Router} from "react-router-dom";
import Content from "../views/content/Content";
import Login from "../views/login/Login";
import App from "../views/home/App";
import Register from "../views/clinical/Register";
import Prescribes from "../views/prescribe/Prescribes";
import Appointment from "../views/appointment/appointment";
import DiagTest from "../views/diag_test/DiagTest";
import PharmacyInventory from "../views/prescribe/medicine/PharmacyInventory"
import Payments from "../views/payment/Payments"
import HistoryPayments from "../views/payment/HistoryPayments"
import Dashboard from "../admin/view/Dashboard"
import User from "../admin/view/User"
import Home from "../admin/view/Home"
import Bill from "../admin/view/Bill"
import MedicinesList from "../admin/view/component/medicines/MedicinesList";
import ServicesList from "../admin/view/component/services/ServicesList";
import RecordsUnpaid from "../views/payment/RecordsUnpaid";

function Index() {
    return (
        <Routes>
            <Route path="/" element={<Login />} />

            <Route path="/home" element={<App />}>
                <Route index element={<Content />} />
                <Route path="khambenh" element={<Register />} />
                <Route path="kethuoc" element={<Prescribes />} />
                <Route path="henkham" element={<Appointment />} />
                <Route path="xetnghiem" element={<DiagTest />} />
                <Route path="khothuoc" element={<PharmacyInventory />}/>
                <Route path="thanhtoan" element={<Payments />}/>
                <Route path="lichsuthanhtoan" element={<HistoryPayments />}/>
                <Route path="chuathanhtoan" element={<RecordsUnpaid />}/>
            </Route>

            <Route path="/admin" element={<Dashboard />}>
                <Route index element={<Home />} />
                <Route path="nhanvien" element={<User />} />
                <Route path="hoadon" element={<Bill />} />
                <Route path="medicines" element={<MedicinesList />} />
                <Route path="services" element={<ServicesList />} />
            </Route>
            
        </Routes>
    );
}

export default Index ;