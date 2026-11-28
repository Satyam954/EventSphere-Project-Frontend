import axios from "axios";

const api = axios.create(
    {
        baseURL: "https://eventsphere-server-mfdb.onrender.com"
    }
)


// api.interceptors.request.use(onFulfilled ,  onfreject)
api.interceptors.request.use((req) => {
    // extra information
    req.headers.token = "Secret-token"
    return req
},
    (err) => { })
api.interceptors.response.use((responce) => {
    // console.log(res);
    return responce.data.data

}, (err) => { })


export default api
