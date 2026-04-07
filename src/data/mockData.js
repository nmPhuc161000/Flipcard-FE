import { alphabets } from "./alphabets";
import { vocabulary } from "./vocabulary";

// Kết hợp hai danh sách lại để sử dụng đồng nhất toàn app
// Nếu về sau bạn muốn tách ra trang riêng cho Alphabet và Vocab,
// thì có thể bỏ gộp và lấy từng list ra xài.
export const data = [...alphabets, ...vocabulary];
