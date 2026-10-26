
import axios from "axios";

const API_URL = "https://smartcity-vj9d.onrender.com/user";

export const registerUser = async (userData) => {

    return await axios.post(
        `${API_URL}/register`,
        userData
    );
};

export const getAllUsers = async () => {

    return await axios.get(
        `${API_URL}/all`
    );
};
