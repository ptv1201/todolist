import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import React, { useState } from "react";
import ReadingService from "../readingService";
import "../CSS/ReadingForm.css";
const ReadingForm = ({ setReadings }) => {
    const [name, setName] = useState("");
    const [link, setLink] = useState("");
    const handleAdd = () => {
        if (name.trim() && link.trim()) {
            const newItem = ReadingService.add(name, link);
            setReadings(prev => [...prev, newItem]);
            setName("");
            setLink("");
        }
    };
    return (_jsxs("div", { className: "readingForm", children: [_jsx("input", { type: "text", placeholder: "T\u00EAn t\u00E0i li\u1EC7u", value: name, onChange: e => setName(e.target.value) }), _jsx("input", { type: "text", placeholder: "\u0110\u01B0\u1EDDng link PDF", value: link, onChange: e => setLink(e.target.value) }), _jsx("button", { onClick: handleAdd, children: "Th\u00EAm" })] }));
};
export default ReadingForm;
//# sourceMappingURL=readingForm.js.map