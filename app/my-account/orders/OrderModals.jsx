"use client";

import { LuX } from "react-icons/lu";

export function ViewOrderModal({ order, onClose }) {
  if (!order) return null;
  return (
    <div role="dialog" aria-modal="true" className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div onClick={onClose} className="fixed inset-0 bg-slate-950/35 backdrop-blur-[2px]" />
      <div className="relative z-10 w-full max-w-md bg-white border border-gray-200 rounded-md p-5 sm:p-6 shadow-xl space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-gray-100">
          <h2 className="text-base font-bold text-gray-800">Order #{order.id}</h2>
          <button onClick={onClose} className="p-1 text-gray-400 hover:text-gray-700 rounded cursor-pointer"><LuX className="w-5 h-5" /></button>
        </div>
        <div className="space-y-1 text-xs text-gray-600">
          <p><strong className="text-gray-800">Customer:</strong> {order.customer.name} ({order.customer.email})</p>
          <p><strong className="text-gray-800">Location:</strong> {order.location || "-"}</p>
          <p><strong className="text-gray-800">Status:</strong> {order.status}</p>
          <p><strong className="text-gray-800">Created:</strong> {order.createdAt || "-"}</p>
          <p><strong className="text-gray-800">Modified:</strong> {order.updatedAt || "-"}</p>
        </div>
        <div className="border-t border-gray-100 pt-3 space-y-2">
          {order.items.map((item, i) => (
            <div key={`${order.id}-item-${i}`} className="flex items-center justify-between text-xs sm:text-sm">
              <div>
                <p className="font-medium text-gray-800">{item.name}</p>
                <p className="text-xs text-gray-500">Qty: {item.qty}</p>
              </div>
              <span className="font-semibold text-gray-800">${(item.price * item.qty).toFixed(2)}</span>
            </div>
          ))}
        </div>
        <div className="pt-3 border-t border-gray-200 flex items-center justify-between text-sm font-bold text-gray-900">
          <span>Total</span>
          <span className="text-[#00a878]">${Number(order.total || 0).toFixed(2)}</span>
        </div>
      </div>
    </div>
  );
}

export function EditOrderModal({ order, statusValue, setStatusValue, onSave, onClose }) {
  if (!order) return null;
  return (
    <div role="dialog" aria-modal="true" className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div onClick={onClose} className="fixed inset-0 bg-slate-950/35 backdrop-blur-[2px]" />
      <form onSubmit={onSave} className="relative z-10 w-full max-w-sm bg-white border border-gray-200 rounded-md p-5 sm:p-6 shadow-xl space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-gray-100">
          <h2 className="text-base font-bold text-gray-800">Edit #{order.id}</h2>
          <button type="button" onClick={onClose} className="p-1 text-gray-400 hover:text-gray-700 rounded cursor-pointer"><LuX className="w-5 h-5" /></button>
        </div>
        <div>
          <label htmlFor="orderStatusSelect" className="block text-xs font-medium text-gray-600 mb-1.5">Order Status</label>
          <select id="orderStatusSelect" value={statusValue} onChange={(e) => setStatusValue(e.target.value)} className="w-full h-10 px-3 text-sm text-gray-800 bg-white border border-gray-300 rounded focus:outline-none focus:border-[#00a878]">
            <option value="Processing">Processing</option>
            <option value="Delivered">Delivered</option>
            <option value="Cancelled">Cancelled</option>
            <option value="Refunded">Refunded</option>
          </select>
        </div>
        <div className="flex items-center justify-end gap-2 pt-2">
          <button type="button" onClick={onClose} className="px-3.5 py-2 rounded border border-gray-200 text-xs font-medium text-gray-600 hover:bg-gray-50 cursor-pointer">Cancel</button>
          <button type="submit" className="px-4 py-2 rounded bg-[#00a878] hover:bg-[#009268] text-xs font-semibold text-white cursor-pointer">Save Changes</button>
        </div>
      </form>
    </div>
  );
}