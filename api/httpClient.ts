import axios from "axios";
import toast from "react-hot-toast";

const http = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL,
  headers: {
    "Content-Type": "application/json"
  }
});

http.interceptors.response.use(
  (response) => {
    const res = response.data;

    

  
    if (res?.success === false) {
      const errors = res?.errors;

      if (Array.isArray(errors) && errors.length > 0) {
        errors.forEach((err: string) => toast.error(err));
      } else {
        toast.error(res?.message || "Request failed");
      }

      return Promise.reject(res);
    }

    
   

    return response;
  },

  (error) => {
    const res = error?.response?.data;

   
    if (res?.errors && Array.isArray(res.errors)) {
      res.errors.forEach((err: string) => {
        toast.error(err);
      });
    } else {
      const message =
        res?.message || error?.message || "Something went wrong";

      toast.error(message);
    }

    return Promise.reject(error);
  }
);



export default http;