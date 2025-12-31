import React from 'react';
import { Button, Drawer } from 'antd';
import {SpeakerWaveIcon, DocumentDuplicateIcon} from "@heroicons/react/24/solid"
import Call_patient from '../drawer/Call_pantient';

function Footer() {
    const [open, setOpen] = React.useState(false);
    const [loading, setLoading] = React.useState(true);
    const showLoading = () => {
        setOpen(true);
        setLoading(true);
            setTimeout(() => {
            setLoading(false);
        }, 2000);
    };
    return (
        <>
            <footer className="bg-slate-200 text-black p-2 rounded-lg shadow-md fixed bottom-0 right-0">
                <div className="container mx-auto flex justify-between items-center">
                <nav></nav>
                <nav className="flex gap-2">
                    <Button type="primary" onClick={showLoading}>
                            <SpeakerWaveIcon className="w-5 h-5 text-black-500" />
                            Gọi bệnh nhân
                    </Button>
                    <Call_patient open={open} setOpen={setOpen}/>
                </nav>
                </div>
            </footer>
        </>
    );
}

export default Footer;
