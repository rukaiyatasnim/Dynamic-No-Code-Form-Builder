import React, { useRef } from "react";
import { useDrag, useDrop } from "react-dnd";
import { Settings, Trash2, Copy } from "lucide-react";

const FormFieldWrapper = ({
    field,
    index,
    moveField,
    onSettings,
    onDelete,
    onDuplicate,
    readOnly,
}) => {
    const ref = useRef(null);

    const [, drag] = useDrag({
        type: "FIELD",
        item: { index },
        canDrag: !readOnly,
    });

    const [, drop] = useDrop({
        accept: "FIELD",
        hover(item) {
            if (!ref.current || readOnly) return;
            const dragIndex = item.index;
            const hoverIndex = index;
            if (dragIndex === hoverIndex) return;
            moveField(dragIndex, hoverIndex);
            item.index = hoverIndex;
        },
    });

    drag(drop(ref));

    const baseInput =
        "mt-1 block w-full rounded-xl border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2";

    const renderField = () => {
        switch (field.type) {
            case "text":
            case "email":
            case "time":
            case "date":
            case "file":
                return (
                    <>
                        <label className="text-sm font-medium text-gray-700">{field.label}</label>
                        <input
                            type={field.type}
                            name={field.name}
                            placeholder={field.placeholder || ""}
                            required={field.required}
                            className={baseInput}
                            readOnly={readOnly}
                        />
                    </>
                );

            case "select":
                return (
                    <>
                        <label className="text-sm font-medium text-gray-700">{field.label}</label>
                        <select
                            name={field.name}
                            required={field.required}
                            className={baseInput}
                            disabled={readOnly}
                        >
                            <option value="">{field.placeholder || "Select"}</option>
                            {field.options?.map((opt, i) => {
                                const [label, value] = opt.split("=");
                                return <option key={i} value={value}>{label}</option>;
                            })}
                        </select>
                    </>
                );

            case "radio":
            case "checkbox":
                return (
                    <>
                        <p className="text-sm font-medium text-gray-700 mb-1">{field.label}</p>
                        <div className="flex gap-4 flex-wrap">
                            {field.options?.map((opt, i) => {
                                const [label, value] = opt.split("=");
                                return (
                                    <label key={i} className="flex items-center gap-2">
                                        <input
                                            type={field.type}
                                            name={field.name}
                                            value={value}
                                            disabled={readOnly}
                                            className="text-indigo-600 focus:ring-indigo-500"
                                        />
                                        {label}
                                    </label>
                                );
                            })}
                        </div>
                    </>
                );

            case "acceptance":
                return (
                    <div className="md:col-span-2 mt-4 flex items-center">
                        <input
                            type="checkbox"
                            id={field.id}
                            name={field.name}
                            required={field.required}
                            disabled={readOnly}
                            className="h-5 w-5 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"
                        />
                        <label
                            htmlFor={field.id}
                            className="ml-3 text-gray-800 font-medium cursor-pointer flex-1"
                            dangerouslySetInnerHTML={{ __html: field.content }}
                        />
                    </div>
                );



            default:
                return null;
        }
    };

    return (
        <div
            ref={ref}
            className="relative group border rounded-xl p-4 bg-white shadow-sm hover:shadow-md transition cursor-move"
        >
            {renderField()}

            {!readOnly && field.type !== "acceptance" && (
                <div className="absolute top-2 right-2 hidden group-hover:flex gap-2">
                    <button
                        onClick={() => onSettings(field)}
                        className="p-1 bg-indigo-100 hover:bg-indigo-200 rounded-full"
                    >
                        <Settings size={16} className="text-indigo-600" />
                    </button>
                    <button
                        onClick={() => onDuplicate(field)}
                        className="p-1 bg-green-100 hover:bg-green-200 rounded-full"
                    >
                        <Copy size={16} className="text-green-600" />
                    </button>
                    <button
                        onClick={() => onDelete(field)}
                        className="p-1 bg-red-100 hover:bg-red-200 rounded-full"
                    >
                        <Trash2 size={16} className="text-red-600" />
                    </button>
                </div>
            )}
        </div>
    );
};

export default FormFieldWrapper;
