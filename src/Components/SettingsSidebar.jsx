import React from "react";
import { X } from "lucide-react";

const SettingsSidebar = ({ field, onChange, onClose }) => {
    if (!field) return null;

    return (
        <div className="fixed top-0 right-0 h-full w-96 bg-white shadow-2xl border-l z-50 flex flex-col">
            {/* Header */}
            <div className="flex justify-between items-center px-6 py-4 border-b bg-gray-50">
                <h3 className="text-lg font-semibold text-indigo-700">⚙️ Field Settings</h3>
                <button
                    onClick={onClose}
                    className="p-2 rounded-full hover:bg-gray-200 transition"
                >
                    <X size={20} />
                </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto p-6 space-y-5">
                {/* Label */}
                <div>
                    <label className="block text-sm font-medium text-gray-700">Label</label>
                    <input
                        type="text"
                        value={field.label || ""}
                        onChange={(e) => onChange({ ...field, label: e.target.value })}
                        className="mt-1 w-full border rounded-lg p-2 text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                    />
                </div>

                {/* Name */}
                <div>
                    <label className="block text-sm font-medium text-gray-700">Name</label>
                    <input
                        type="text"
                        value={field.name || ""}
                        onChange={(e) => onChange({ ...field, name: e.target.value })}
                        className="mt-1 w-full border rounded-lg p-2 text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                    />
                </div>

                {/* Placeholder */}
                {["text", "email", "time", "date", "file", "select"].includes(field.type) && (
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Placeholder</label>
                        <input
                            type="text"
                            value={field.placeholder || ""}
                            onChange={(e) => onChange({ ...field, placeholder: e.target.value })}
                            className="mt-1 w-full border rounded-lg p-2 text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                        />
                    </div>
                )}

                {/* Required */}
                <div className="flex items-center gap-2">
                    <input
                        type="checkbox"
                        checked={field.required || false}
                        onChange={(e) => onChange({ ...field, required: e.target.checked })}
                        className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"
                    />
                    <label className="text-sm font-medium text-gray-700">Required</label>
                </div>

                {/* Options */}
                {["select", "radio", "checkbox"].includes(field.type) && (
                    <div>
                        <label className="block text-sm font-medium text-gray-700">
                            Options (key=value per line)
                        </label>
                        <textarea
                            value={field.options?.join("\n") || ""}
                            onChange={(e) =>
                                onChange({ ...field, options: e.target.value.split("\n") })
                            }
                            className="mt-1 w-full border rounded-lg p-2 text-sm h-32 font-mono bg-gray-50 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                        />
                    </div>
                )}
            </div>

            {/* Footer */}
            <div className="p-4 border-t bg-gray-50">
                <button
                    onClick={onClose}
                    className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2 px-4 rounded-lg font-medium transition"
                >
                    Save & Close
                </button>
            </div>
        </div>
    );
};

export default SettingsSidebar;
