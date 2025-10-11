const LOCAL_STORAGE_KEY = "readingList";
const ReadingService = {
    getAll: () => {
        const data = localStorage.getItem(LOCAL_STORAGE_KEY);
        return data ? JSON.parse(data) : [];
    },
    add: (name, link) => {
        const readings = ReadingService.getAll();
        const newItem = {
            id: readings.length + 1,
            name,
            link,
            status: "chưa đọc",
        };
        const updated = [...readings, newItem];
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updated));
        return newItem;
    },
    delete: (id) => {
        const readings = ReadingService.getAll().filter(r => r.id !== id);
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(readings));
    },
    nextStatus: (id) => {
        const readings = ReadingService.getAll();
        const updated = readings.map(r => {
            if (r.id === id) {
                let newStatus;
                if (r.status === "chưa đọc")
                    newStatus = "đang đọc";
                else if (r.status === "đang đọc")
                    newStatus = "đã đọc";
                else
                    newStatus = "chưa đọc";
                return { ...r, status: newStatus };
            }
            return r;
        });
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updated));
        return updated.find(r => r.id === id);
    },
};
export default ReadingService;
//# sourceMappingURL=readingService.js.map