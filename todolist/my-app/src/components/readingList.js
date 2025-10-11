import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from "react";
import ReadingService from "../readingService";
import { RiDeleteBin5Fill } from "react-icons/ri";
import { FaArrowAltCircleRight } from "react-icons/fa";
import ReadingForm from "./readingForm";
import "../CSS/readingList.css";
function ReadingList() {
    const [readings, setReadings] = useState(ReadingService.getAll());
    const handleDelete = (id) => {
        ReadingService.delete(id);
        setReadings(prev => prev.filter(r => r.id !== id));
    };
    const handleStatus = (id) => {
        const updated = ReadingService.nextStatus(id);
        setReadings(prev => prev.map(r => (r.id === id ? updated : r)));
    };
    return (_jsxs("div", { className: "readingContainer", children: [_jsx("div", { children: _jsx(ReadingForm, { setReadings: setReadings }) }), _jsx("div", { className: "readingItems", children: readings.map(r => (_jsxs("div", { className: "readingItem", children: [_jsxs("a", { href: r.link, target: "_blank", rel: "noreferrer", children: [_jsx(FaArrowAltCircleRight, {}), " ", r.name] }), _jsx("span", { onClick: () => handleStatus(r.id), children: r.status }), _jsx("button", { onClick: () => handleDelete(r.id), children: _jsx(RiDeleteBin5Fill, {}) })] }, r.id))) })] }));
}
export default ReadingList;
//# sourceMappingURL=readingList.js.map