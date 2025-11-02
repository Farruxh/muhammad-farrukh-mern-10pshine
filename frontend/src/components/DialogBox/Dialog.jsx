import React from "react";

export default function Dialog({ isOpen, title, message, onConfirmText, onConfirm, onCancelText, onCancel }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/40 z-50 backdrop-blur-sm">
      <div className="bg-gradient-to-br from-gray-200/20 to-gray-100/10 text-white rounded-xl shadow-lg p-6 w-full max-w-sm text-center">
        <h2 className="text-lg font-semibold mb-3 text white">{title}</h2>
        <p className="text-white mb-6">{message}</p>

        <div className="flex justify-center gap-4">
          <button
            onClick={onCancel}
            className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition cursor-pointer"
          >
            {onCancelText}
          </button>
          <button
            onClick={onConfirm}
            className="bg-gray-300 text-gray-800 px-4 py-2 rounded-lg hover:bg-gray-400 transition cursor-pointer"
          >
            {onConfirmText}
          </button>
        </div>
      </div>
    </div>
  );
}
