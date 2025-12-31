import React, { useMemo, useState, useEffect } from "react";
import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  getFilteredRowModel,
  flexRender,
} from "@tanstack/react-table";
import {
  PlusIcon,
  ArrowPathIcon,
  PencilSquareIcon,
  TrashIcon,
  MagnifyingGlassIcon,
} from "@heroicons/react/24/outline";
import { Button } from 'antd';
import { format, parseISO } from "date-fns";
import { vi } from "date-fns/locale";
import { userMedicalStore } from "../../store/MedicalRecordStore";

export default function RecordsUnpaid() {
  const [globalFilter, setGlobalFilter] = useState("");
  const [data, setData] = useState([]);
  const recordsunpaid = userMedicalStore((state) => state.recordsunpaid);
  const gettUnpaoidRecords = userMedicalStore((state) => state.gettUnpaoidRecords);
  const getRecords = userMedicalStore((state) => state.getRecords);
  const medicalRecords = userMedicalStore((state) => state.medicalRecords);

  useEffect(() => {
    gettUnpaoidRecords();
    getRecords();
  },[]);

  const formatDateFE = (input) => {
    if (!input) return "";
    const date = parseISO(input);

    return format(date, "dd/MM/yyyy HH:mm", { locale: vi });
  };  

  useEffect(() => {
    if (medicalRecords.length > 0) {

      const unpaidSet = new Set(
        recordsunpaid.map(item => item.medical_records_id)
      );

      const mapped = medicalRecords.map((item) => {
        const formattedCreateAt = item.medical_records_date
          ? formatDateFE(item.medical_records_date) : "";

        return {
          id: item.medical_records_id,
          medical_records_code: item.medical_records_code,
          patients_id: item.patients_id,
          patients_name: item?.patients?.patients_name,
          patients_identity: item?.patients?.patients_identify,
          medical_records_date: formattedCreateAt,

          // ⭐ trạng thái
          status: unpaidSet.has(item.medical_records_id)
            ? "Chưa thanh toán"
            : "Đã thanh toán",
        };
      });

      setData(mapped);
    }
  }, [medicalRecords, recordsunpaid]);

  const columns = useMemo(
    () => [
      { accessorKey: "medical_records_code", header: "Mã KCB" },
      { accessorKey: "patients_id", header: "Mã BN" },
      { accessorKey: "patients_name", header: "Tên Bệnh nhân" },
      { accessorKey: "patients_identity", header: "CCCD" },
      { accessorKey: "medical_records_date", header: "Ngày khám" },
      {
        accessorKey: "status",
        header: "Trạng thái",
        cell: ({ getValue }) => {
          const value = getValue();
          return (
            <span
              className={`px-2 py-1 rounded-full text-xs font-semibold
                ${value === "Chưa thanh toán"
                  ? "bg-red-100 text-red-600"
                  : "bg-green-100 text-green-600"}
              `}
            >
              {value}
            </span>
          );
        },
      },
    ],
    []
  );

  const table = useReactTable({
    data,
    columns,
    state: { globalFilter },
    onGlobalFilterChange: setGlobalFilter,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
  });

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="mb-4">
        <h1 className="text-2xl font-bold text-gray-800">Danh sách bệnh nhân</h1>
      </div>

      <div className="flex flex-wrap items-center gap-2 mb-4">
        <div className="relative">
          <MagnifyingGlassIcon className="absolute left-3 top-2.5 w-5 h-5 text-gray-400" />
          <input
            type="text"
            value={globalFilter ?? ""}
            onChange={(e) => setGlobalFilter(e.target.value)}
            placeholder="Tìm tên bệnh nhân..."
            className="border rounded-lg pl-10 pr-3 py-2 w-64 focus:ring focus:ring-blue-300"
          />
        </div>
        <button className="flex items-center gap-1 border px-3 py-2 rounded-lg hover:bg-gray-100"
          onClick={() => getBunker()}>
          <ArrowPathIcon className="w-5 h-5" />
          Làm mới
        </button>
      </div>

      {/* Table */}
      <div className="bg-white shadow rounded-lg overflow-hidden">
        <table className="w-full text-sm text-left border-collapse">
          <thead className="bg-gray-100">
            {table.getHeaderGroups().map((headerGroup) => (
              <tr key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <th key={header.id} className="px-4 py-2 font-medium text-gray-600">
                    {flexRender(header.column.columnDef.header, header.getContext())}
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody>
            {table.getRowModel().rows.map((row) => (
              <tr key={row.id} className="border-t hover:bg-gray-50">
                {row.getVisibleCells().map((cell) => (
                  <td key={cell.id} className="px-4 py-2">
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
