import axios from "axios";

const API_URL = "/api/users";

export interface RegisterPayload {
    username: string;
    email: string;
    password: string;
}

export interface LoginPayload {
    email: string;
    password: string;
}


const UserService = {
    async register(payload: RegisterPayload) {
        try {
            const res = await axios.post(`${API_URL}/register`, payload);
            return res.data;
        } catch (error) {
            throw new Error("Không thể đăng ký người dùng mới");
        }
    },
async login(payload: LoginPayload) {
  try {
    const res = await axios.post(`${API_URL}/login`, payload, { 
      withCredentials: true 
    });
    
    // Backend trả về user trong body
    //  const user = res.data.user;
    
    // Nếu backend không set cookie, thì lấy token từ response
    // Nhưng ở đây backend set cookie → không cần làm gì thêm

    return res.data;
  } catch (error: any) {
    throw new Error(error?.response?.data?.error || "Không thể đăng nhập");
  }
},

    async logout() {
        try {
            const res = await axios.post(`${API_URL}/logout`);
            return res.data;
        } catch (error) {
            throw new Error("Không thể đăng xuất");
        }
    },

    async getCurrentUser() {
  try {
    const res = await axios.get(`${API_URL}/me`, { withCredentials: true });
    return res.data.user; // { id, username, email }
  } catch (error: any) {
    console.log("chưa đăng nhập")
    return null; // Không có user → chưa login
  }
},
};

export default UserService;