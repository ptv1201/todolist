import type ReadingType from "./reading";
declare const ReadingService: {
    getAll: () => ReadingType[];
    add: (name: string, link: string) => ReadingType;
    delete: (id: number) => void;
    nextStatus: (id: number) => ReadingType;
};
export default ReadingService;
//# sourceMappingURL=readingService.d.ts.map