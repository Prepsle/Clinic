import React, { useMemo, useState, useEffect } from "react";
import Createmedicine from "./Createmedicine"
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
import { useMedicineStore } from '../../../store/MedicineStore';

export default function PharmacyInventory() {
  const [globalFilter, setGlobalFilter] = useState("");
  const [data, setData] = useState([]);
  const [editingItem, setEditingItem] = useState(null);
  const [openResponsive, setopenResponsive] = useState(false);
  const Bunker = useMedicineStore((state) => state.Bunker)
  const getBunker = useMedicineStore((state) => state.getBunker)
  const deleteBunker = useMedicineStore((state) => state.deleteBunker)

  const handleCloseModal = () => {
    setEditingItem(null);
    setopenResponsive(false);
  }

  useEffect(() => {
    getBunker();
  },[]);

  useEffect(() => {
    if (Bunker.length > 0) {
      const mapped = Bunker.map((item) => {
        const formattedCreateAt = item.create_at
          ? new Date(item.create_at).toISOString().slice(0,16)
          : "";

        const formattedExpiry = item.medicines_bunker_usedate
          ? new Date(item.medicines_bunker_usedate).toISOString().slice(0,10)
          : "";

        return {
          id: item.medicines_bunker_id,
          ingredient: item.medicines_bunker_code,
          code: item.prescribes.prescribes_code,
          name: item.prescribes.prescribes_name,
          pre_id: item.prescribes_id,
          quantity: item.medicines_bunker_quantity,
          expiry: formattedExpiry,
          status: item.medicines_bunker_status,
          create_at: formattedCreateAt,
        };
      });
      setData(mapped);
    }
  }, [Bunker]);

  const columns = useMemo(
    () => [
      { accessorKey: "ingredient", header: "Mã nhập hàng" },
      { accessorKey: "code", header: "Mã thuốc" },
      { accessorKey: "name", header: "Tên thuốc" },
      { accessorKey: "quantity", header: "Số lượng" },
      { accessorKey: "expiry", header: "Hạn sử dụng" },
      {
        accessorKey: "status",
        header: "Trạng thái",
        cell: (info) => {
          const value = info.getValue();
          return (
            <span
              className={`px-2 py-1 rounded-full text-xs font-medium ${
                value === "Còn hàng"
                  ? "bg-green-100 text-green-700"
                  : "bg-red-100 text-red-700"
              }`}
            >
              {value}
            </span>
          );
        },
      },
      {
        id: "actions",
        header: "Thao tác",
        cell: (info) => {
          const id = info.row.original.id;
          const item = info.row.original;

          return (
            <div className="flex gap-2 justify-end">
              <button className="p-1 hover:bg-blue-100 rounded"
                      onClick={() => {
                                setEditingItem(item);
                                setopenResponsive(true);
                              }}>
                <PencilSquareIcon className="w-5 h-5 text-blue-600" />
              </button>
              <button className="p-1 hover:bg-red-100 rounded"
                      onClick={() => {
                              if (window.confirm("Bạn có chắc muốn xóa không?")) {
                                deleteBunker(id);
                              }}}>
                <TrashIcon className="w-5 h-5 text-red-600" />
              </button>
            </div>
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
        <h1 className="text-2xl font-bold text-gray-800">Kho thuốc</h1>
        <p className="text-gray-500">
          Quản lý số lượng, giá, hạn sử dụng và thông tin chi tiết của thuốc.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2 mb-4">
        <div className="relative">
          <MagnifyingGlassIcon className="absolute left-3 top-2.5 w-5 h-5 text-gray-400" />
          <input
            type="text"
            value={globalFilter ?? ""}
            onChange={(e) => setGlobalFilter(e.target.value)}
            placeholder="Tìm tên thuốc..."
            className="border rounded-lg pl-10 pr-3 py-2 w-64 focus:ring focus:ring-blue-300"
          />
        </div>
        <div>
          <Button
            className="flex items-center gap-1 border px-2 py-4 text-base rounded-lg hover:bg-gray-100"
            type="primary"
            onClick={() => {
              setEditingItem(null);
              setopenResponsive(true);
            }}
          >
            <PlusIcon className="w-5 h-6" />
            Thêm thuốc
          </Button>

          <Createmedicine
            open={openResponsive}
            onClose={handleCloseModal}
            editData={editingItem}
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
