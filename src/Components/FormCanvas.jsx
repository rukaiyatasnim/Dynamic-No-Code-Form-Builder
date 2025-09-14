import React from "react";
import { useDrop } from "react-dnd";

const FormCanvas = ({ schema, setSchema, children }) => {
    const [{ isOver }, drop] = useDrop({
        accept: "FIELD",
        drop: (item) => {
            const newField = {
                ...item,
                id: Date.now().toString(),
                name: `${item.type}-${Date.now()}`,
                required: false,
            };
            setSchema({ ...schema, fields: [...schema.fields, newField] });
        },
        collect: (monitor) => ({
            isOver: !!monitor.isOver(),
        }),
    });

    return (
        <div
            ref={drop}
            className={`flex-1 p-8 transition-colors ${isOver ? "bg-green-50" : "bg-gray-100"
                }`}
        >
            {children}
        </div>
    );
};

export default FormCanvas;
