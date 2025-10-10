export default interface ReadingType {
  id: number;
  name: string;
  link: string;
  status: "chưa đọc" | "đang đọc" | "đã đọc";
}
