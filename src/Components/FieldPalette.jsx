import React from "react";
import { useDrag } from "react-dnd";
import {
    Type,
    Mail,
    Clock,
    Calendar,
    List,
    Dot,
    CheckSquare,
    Upload,
} from "lucide-react"; // icons

const availableFields = [
    { type: "text", label: "Text Input", placeholder: "Enter text", icon: <Type size={18} /> },
    { type: "email", label: "Email", placeholder: "Enter email", icon: <Mail size={18} /> },
    { type: "time", label: "Time", icon: <Clock size={18} /> },
    { type: "date", label: "Date", icon: <Calendar size={18} /> },
    { type: "select", label: "Select", options: ["Option 1", "Option 2"], icon: <List size={18} /> },
    { type: "radio", label: "Radio", options: ["Option 1", "Option 2"], icon: <Dot size={18} /> },
    { type: "checkbox", label: "Checkbox", options: ["Option 1", "Option 2"], icon: <CheckSquare size={18} /> },
    { type: "file", label: "File Upload", icon: <Upload size={18} /> },
];

const PaletteItem = ({ field }) => {
    const [, drag] = useDrag({
        type: "FIELD",
        item: { ...field },
    });

    return (
        <div
            ref={drag}
            className="flex items-center gap-2 p-3 mb-3 border border-gray-200 
                       rounded-xl bg-gradient-to-r from-gray-50 to-white 
                       shadow-sm hover:shadow-md cursor-move 
                       hover:bg-indigo-50 transition"
        >
            <span className="text-indigo-600">{field.icon}</span>
            <span className="font-medium text-gray-700">{field.label}</span>
        </div>
    );
};

const FieldPalette = () => (
    <div className="w-72 p-6 border-r border-gray-200 bg-white">
        <h3 className="text-xl font-bold mb-6 text-indigo-700">📌 Field Palette</h3>
        <div className="grid gap-3">
            {availableFields.map((f, i) => (
                <PaletteItem key={i} field={f} />
            ))}
        </div>
    </div>
);

export default FieldPalette;
