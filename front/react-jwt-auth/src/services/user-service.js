import axios from "axios";
import authHeader from "./auth-header";

const API_URL = "http://localhost:8083/api/"

class UserService{
    getUserBoard(){
        return axios.get(API_URL + 'user',{headers:authHeader()});
    }
    getPublicContent() {
    return axios.get(API_URL + 'get');
  }
}

export default new UserService();