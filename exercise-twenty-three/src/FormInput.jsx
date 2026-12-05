import React from 'react';

export function FormInput({ label, name, type = "text", value, onChange, error, icon: Icon, min, max }) {
  return (
    <div>
      <label className="block text-sm font-medium text-zinc-700 mb-1">
        {label}
      </label>
      <div className="relative rounded-lg shadow-sm">
        {Icon && (
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-zinc-400">
            <Icon className="h-4 w-4" />
          </div>
        )}
        <input
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          min={min}
          max={max}
          className={`block w-full rounded-lg border ${
            error
              ? 'border-red-300 ring-red-500 bg-red-50/30'
              : value 
              ? 'border-emerald-300 ring-emerald-500 bg-emerald-50/10'
              : 'border-zinc-300 ring-blue-500'
          } ${Icon ? 'pl-10' : 'px-3'} py-2 text-sm text-zinc-900 focus:outline-none focus:ring-2`}
        />
      </div>
      {error && (
        <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
          <span>⚠️</span> {error}
        </p>
      )}
    </div>
  );
}