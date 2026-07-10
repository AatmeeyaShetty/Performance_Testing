import http from 'k6/http';
import { check,sleep } from 'k6';
import { htmlReport} from "./bundle.js";


export const options = {
    stages:[
        {
            duration: '10s' , target: 20
        },
        {
            duration:'30s',target: 20
        },
        {
            duration:'20s',target: 0
        },
    ],
};

// The default exported function is gonna be picked up by k6 as the entry point for the test script. It will be executed repeatedly in "iterations" for the whole duration of the test.
export default function () {
    const username = "default";
    const password = "12345678";
    const url = `https://${username}:${password}@quickpizza.grafana.com/api/basic-auth/${username}/${password}`;
    let res = http.get(url);
    // const payload = JSON.stringify({
    //     username: "default",
    //     password:"12345678"
    // });
    const params = {
        headers:{
            "Content-Type":"application/json",
        },
    };
    // const res = http.post(url,payload,params);
    check(res,{
        "Status is 200": (r) => r.status ===200,
        "Login successful": (r) => {
            if (r.status !==200) return false;
            try{
                const body = r.json();
                return body && body.authenticated === true;

            }catch(e){
                return false;
            }
        }
    });
    console.log("Status",res.status)
    console.log("response",res.body)
    sleep(1);
}
 export function handleSummary(data){
    return{
        "summary.html":htmlReport(data),
    };
}