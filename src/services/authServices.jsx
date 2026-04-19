import axios from "axios";

const login = async (payload) => {
    try {
        const  data  = await axios.post(
            "http://localhost:9090/login",
            payload
        );
        return data;
    } catch (error) {
        console.error("Login Error:", error.response?.data || error.message);
        throw error;
    }
};

export { login };