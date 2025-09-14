import React, { useState, useEffect } from "react";
import { DndProvider } from "react-dnd";
import { HTML5Backend } from "react-dnd-html5-backend";
import toast, { Toaster } from "react-hot-toast";
import FormFieldWrapper from "./FormFieldWrapper";
import SettingsSidebar from "./SettingsSidebar";
import FieldPalette from "./FieldPalette";
import FormCanvas from "./FormCanvas"; // Drop area

// Initial schema
const initialSchema = {
    id: "777w5d35",
    name: "Dynamic No-Code Form Builder",
    successMessage: "Form submitted successfully!",
    fields: [
        { id: "mffkcgsa", type: "text", label: "Name", name: "name", placeholder: "Enter your Name", required: true, columnWidth: "50%" },
        { id: "72hje740", type: "email", label: "Email", name: "email", placeholder: "Your Email Address", required: true, columnWidth: "50%" },
        { id: "0l3jl63i", type: "time", label: "Time", name: "time", required: false, columnWidth: "50%" },
        { id: "4964r7li", type: "date", label: "Date", name: "date", required: false, columnWidth: "50%" },
        { id: "3vlb0g2e", type: "radio", label: "Radio Input", name: "radioInput", options: ["Option 1=option1", "Option 2=option2", "Option 3=option3"], required: false, columnWidth: "50%" },
        { id: "n2t18jme", type: "checkbox", label: "Checkbox Input", name: "checkboxInput", options: ["Option 1=option1", "Option 2=option2", "Option 3=option3"], required: false, columnWidth: "50%" },
        { id: "6x0gza3h", type: "file", label: "Upload", name: "upload", columnWidth: "33%" },
        { id: "7azo7fj6", type: "select", label: "Select", name: "select", placeholder: "Select", options: ["Option 1=option-1", "Option 2=option-2"], columnWidth: "66%" },
        { id: "b5dbentx", type: "acceptance", label: "Terms & Conditions", content: "<p><strong>I agree with all terms and conditions.</strong></p>", required: true, columnWidth: "100%" },
    ],
};

const DynamicForm = () => {
    const [schema, setSchema] = useState(initialSchema);
    const [activeField, setActiveField] = useState(null);
    const [previewMode, setPreviewMode] = useState(false);
    const [formData, setFormData] = useState(null);

    useEffect(() => {
        const stored = localStorage.getItem("form-schema");
        if (stored) setSchema(JSON.parse(stored));
    }, []);

    useEffect(() => {
        localStorage.setItem("form-schema", JSON.stringify(schema));
    }, [schema]);

    const handleFieldChange = (updatedField) => {
        setSchema(prev => ({
            ...prev,
            fields: prev.fields.map(f => f.id === updatedField.id ? { ...f, ...updatedField } : f),
        }));
        setActiveField(updatedField);
    };

    const handleDelete = (field) => setSchema({ ...schema, fields: schema.fields.filter(f => f.id !== field.id) });

    const handleDuplicate = (field) => {
        const newField = { ...field, id: Date.now().toString() };
        const idx = schema.fields.findIndex(f => f.id === field.id);
        const newFields = [...schema.fields];
        newFields.splice(idx + 1, 0, newField);
        setSchema({ ...schema, fields: newFields });
    };

    const moveField = (fromIndex, toIndex) => {
        const updated = [...schema.fields];
        const [moved] = updated.splice(fromIndex, 1);
        updated.splice(toIndex, 0, moved);
        setSchema({ ...schema, fields: updated });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const data = {};
        const formElements = e.target.elements;

        schema.fields.forEach(field => {
            if (field.type === "checkbox") {
                const checked = Array.from(formElements[field.name] || []).filter(el => el.checked).map(el => el.value);
                data[field.name] = checked;
            } else if (field.type === "file") {
                data[field.name] = formElements[field.name]?.files[0]?.name || "";
            } else {
                data[field.name] = formElements[field.name]?.value || "";
            }
        });

        setFormData(data);

        // Show success toast in preview mode
        if (previewMode) {
            toast.success(schema.successMessage || "Form submitted successfully!");
        }
    };

    return (
        <DndProvider backend={HTML5Backend}>
            <Toaster position="top-right" reverseOrder={false} />
            <div className="flex min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50">

                {/* Field Palette */}
                <FieldPalette schema={schema} setSchema={setSchema} />

                {/* Form Canvas */}
                <FormCanvas schema={schema} setSchema={setSchema}>
                    <div className="flex justify-between mb-6 items-center">
                        <h2 className="text-3xl font-extrabold text-indigo-700 tracking-tight">
                            {schema.name}
                        </h2>
                        <button
                            onClick={() => setPreviewMode(p => !p)}
                            className={`px-5 py-2.5 rounded-xl shadow-md font-medium transition 
                                ${previewMode
                                    ? "bg-rose-500 text-white hover:bg-rose-600"
                                    : "bg-emerald-500 text-white hover:bg-emerald-600"
                                }`}
                        >
                            {previewMode ? "Exit Preview" : "Preview"}
                        </button>
                    </div>

                    <form
                        className="grid grid-cols-1 md:grid-cols-2 gap-6 p-8 border-2 border-indigo-100 
                                   rounded-2xl bg-white shadow-xl"
                        onSubmit={handleSubmit}
                    >
                        {schema.fields.map((field, index) => (
                            <FormFieldWrapper
                                key={field.id}
                                field={field}
                                index={index}
                                moveField={moveField}
                                onSettings={previewMode ? undefined : setActiveField}
                                onDelete={previewMode ? undefined : handleDelete}
                                onDuplicate={previewMode ? undefined : handleDuplicate}
                                readOnly={previewMode}
                            />
                        ))}

                        <div className="md:col-span-2 flex justify-center mt-6">
                            <button
                                type="submit"
                                disabled={previewMode}
                                className={`px-8 py-3 font-semibold rounded-xl shadow-lg transform transition 
                                    ${previewMode
                                        ? "bg-gray-300 text-gray-600 cursor-not-allowed"
                                        : "bg-indigo-600 text-white hover:bg-indigo-700 hover:scale-105"
                                    }`}
                            >
                                Submit
                            </button>
                        </div>
                    </form>

                    {!previewMode && formData && (
                        <div className="mt-10 bg-slate-50 border border-slate-200 rounded-xl shadow-inner p-6">
                            <h3 className="text-lg font-bold text-slate-700 mb-4">Submitted Data</h3>
                            <pre className="p-4 bg-slate-900 text-slate-100 rounded-lg overflow-x-auto">
                                {JSON.stringify(formData, null, 2)}
                            </pre>
                        </div>
                    )}
                </FormCanvas>

                {/* Settings Sidebar */}
                {!previewMode && activeField && (
                    <SettingsSidebar
                        field={activeField}
                        onChange={handleFieldChange}
                        onClose={() => setActiveField(null)}
                    />
                )}
            </div>
        </DndProvider>
    );
};

export default DynamicForm;
