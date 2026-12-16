"use client";

import Image from "next/image";
import { LuPencil, LuEye, LuTrash2 } from "react-icons/lu";

const STATUS_STYLE = {
  Delivered: { dot: "bg-emerald-500", text: "text-emerald-700" },
  Processing: { dot: "bg-amber-500", text: "text-amber-700" },
  Cancelled: { dot: "bg-red-500", text: "text-red-600" },
  Refunded: { dot: "bg-gray-500", text: "text-gray-700" },
};

export default function OrderTable({
  paginatedOrders,
  visibleColumns,
  onEdit,
  onView,
  onDelete,
}) {
  const truncateId = (id) => (id && id.length > 10 ? id.substring(0, 10) + "..." : id);

  return (
    <>
      {/* Desktop Table */}
      <div className="hidden md:block border border-gray-200/90 rounded-md overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-max">
            <thead className="bg-[#f8f9fa] border-b border-gray-200 text-[11px] font-semibold uppercase tracking-wider text-gray-500">
              <tr>
                {visibleColumns.orderId && <th className="py-3 px-4">Order ID</th>}
                {visibleColumns.customer && <th className="py-3 px-4">Customer</th>}
                {visibleColumns.items && <th className="py-3 px-4">Items & Qty</th>}
                {visibleColumns.total && <th className="py-3 px-4">Total Price</th>}
                {visibleColumns.dates && <th className="py-3 px-4">Dates</th>}
                {visibleColumns.status && <th className="py-3 px-4">Status</th>}
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 bg-white text-xs sm:text-sm">
              {paginatedOrders.map((order) => {
                const totalQty = order.items.reduce((acc, it) => acc + (Number(it.qty) || 1), 0);
                const itemsSummary = order.items.map((it) => it.name).join(", ");
                const st = STATUS_STYLE[order.status] || { dot: "bg-gray-400", text: "text-gray-700" };

                return (
                  <tr key={order.id} className="hover:bg-gray-50/70 transition-colors align-middle">
                    {visibleColumns.orderId && (
                      <td className="py-3.5 px-4 font-semibold text-gray-700 whitespace-nowrap" title={order.id}>
                        {truncateId(order.id)}
                      </td>
                    )}
                    {visibleColumns.customer && (
                      <td className="py-3.5 px-4">
                        <div className="flex items-center gap-3 min-w-[200px]">
                          <div className="relative w-9 h-9 rounded-full overflow-hidden border border-gray-200 shrink-0 bg-emerald-50">
                            <Image src={order.customer.avatar} alt={order.customer.name} fill sizes="36px" unoptimized className="object-cover" />
                          </div>
                          <div className="min-w-0">
                            <p className="text-xs sm:text-sm font-semibold text-gray-800 truncate">{order.customer.name}</p>
                            <p className="text-xs text-gray-500 truncate">{order.customer.email}</p>
                          </div>
                        </div>
                      </td>
                    )}
                    {visibleColumns.items && (
                      <td className="py-3.5 px-4 max-w-[240px]">
                        <p title={itemsSummary} className="text-xs sm:text-sm font-medium text-gray-800 truncate">{itemsSummary}</p>
                        <p className="text-xs text-gray-500 mt-0.5">Qty: {totalQty}</p>
                      </td>
                    )}
                    {visibleColumns.total && (
                      <td className="py-3.5 px-4 font-semibold text-gray-800 whitespace-nowrap">
                        ${Number(order.total || 0).toFixed(2)}
                      </td>
                    )}
                    {visibleColumns.dates && (
                      <td className="py-3.5 px-4 whitespace-nowrap">
                        <p className="text-xs font-medium text-gray-700">Created: {order.createdAt || "-"}</p>
                        <p className="text-[11px] text-gray-500 mt-0.5">Modified: {order.updatedAt || "-"}</p>
                      </td>
                    )}
                    {visibleColumns.status && (
                      <td className="py-3.5 px-4 whitespace-nowrap">
                        <span className={`inline-flex items-center gap-1.5 border rounded-2xl px-2 py-1 text-xs font-semibold ${st.text}`}>
                          <span className={`w-1.5 h-1.5 rounded-full ${st.dot}`} />
                          <span>{order.status}</span>
                        </span>
                      </td>
                    )}
                    <td className="py-3.5 px-4 text-right whitespace-nowrap">
                      <div className="inline-flex items-center justify-end gap-1">
                        <button onClick={() => onEdit(order)} title="Edit status" className="p-1.5 rounded text-gray-500 hover:text-[#00a878] hover:bg-emerald-100 transition-colors cursor-pointer">
                          <LuPencil className="w-4.5 h-4.5" />
                        </button>
                        <button onClick={() => onView(order)} title="View details" className="group p-1.5 rounded text-gray-500 hover:bg-purple-100 hover:text-purple-600 transition-colors cursor-pointer">
                          <LuEye className="w-4.5 h-4.5" />
                        </button>
                        <button onClick={() => onDelete(order.id)} title="Delete order" className="p-1.5 rounded text-gray-500 hover:text-red-600 hover:bg-red-100 transition-colors cursor-pointer">
                          <LuTrash2 className="w-4.5 h-4.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Mobile Cards */}
      <div className="md:hidden space-y-3">
        {paginatedOrders.map((order) => {
          const totalQty = order.items.reduce((acc, it) => acc + (Number(it.qty) || 1), 0);
          const itemsSummary = order.items.map((it) => it.name).join(", ");
          const st = STATUS_STYLE[order.status] || { dot: "bg-gray-400", text: "text-gray-700" };

          return (
            <div key={order.id} className="rounded-md border border-gray-200/90 bg-white p-4 space-y-3">
              <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-gray-100">
                <span className="text-xs font-bold text-gray-800">{truncateId(order.id)}</span>
                <span className={`inline-flex items-center gap-1.5 text-xs font-semibold ${st.text}`}>
                  <span className={`w-1.5 h-1.5 rounded-full ${st.dot}`} />
                  <span>{order.status}</span>
                </span>
              </div>
              <div className="flex items-center gap-3">
                <div className="relative w-9 h-9 rounded-full overflow-hidden border border-gray-200 shrink-0 bg-emerald-50">
                  <Image src={order.customer.avatar} alt={order.customer.name} fill sizes="36px" unoptimized className="object-cover" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-gray-800 truncate">{order.customer.name}</p>
                  <p className="text-[11px] text-gray-500 truncate">{order.customer.email}</p>
                </div>
              </div>
              <div className="flex items-start justify-between gap-3 text-xs">
                <div className="min-w-0">
                  <p className="font-medium text-gray-800 truncate">{itemsSummary}</p>
                  <p className="text-gray-500 mt-0.5">Qty: {totalQty}</p>
                </div>
                <span className="font-bold text-gray-900 shrink-0">${Number(order.total || 0).toFixed(2)}</span>
              </div>
              <div className="text-[11px] text-gray-500 space-y-0.5 pt-1 border-t border-gray-50">
                <p>Created: {order.createdAt || "-"}</p>
                <p>Modified: {order.updatedAt || "-"}</p>
              </div>
              <div className="pt-2 border-t border-gray-100 flex items-center justify-end gap-1.5">
                <button onClick={() => onEdit(order)} className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded border border-gray-200 text-xs font-medium text-gray-700 hover:border-[#00a878] hover:text-[#00a878] cursor-pointer">
                  <LuPencil className="w-3.5 h-3.5" /><span>Edit</span>
                </button>
                <button onClick={() => onView(order)} className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded border border-gray-200 text-xs font-medium text-gray-700 hover:bg-purple-50 hover:text-purple-600 hover:border-purple-600 cursor-pointer">
                  <LuEye className="w-3.5 h-3.5" /><span>View</span>
                </button>
                <button onClick={() => onDelete(order.id)} className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded border border-red-200 text-xs font-medium text-red-600 hover:bg-red-50 cursor-pointer">
                  <LuTrash2 className="w-3.5 h-3.5" /><span>Delete</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}