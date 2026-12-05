import React from 'react';

export function SuccessModal({ isOpen, onClose, formData }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
      <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl text-center space-y-4 animate-in fade-in zoom-in duration-200">
        <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto text-2xl font-bold">
          ✓
        </div>
        <h3 className="text-xl font-bold text-zinc-900">Application Submitted!</h3>
        <p className="text-sm text-zinc-600">
          Mahadsanid <span className="font-semibold text-zinc-900">{formData.fullName}</span>. Codsigaaga doorka <span className="font-semibold text-zinc-900">{formData.role}</span> waa la helay.
        </p>
        <button
          onClick={onClose}
          className="w-full py-2.5 bg-zinc-900 text-white rounded-xl font-medium hover:bg-zinc-800 transition-colors"
        >
          Xir / Dib u bilow
        </button>
      </div>
    </div>
  );
}