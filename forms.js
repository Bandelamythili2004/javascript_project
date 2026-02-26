let register = ()=>{

     let fname = document.forms["regForm"]["fname"].value;
let arr1 = [];
if(/^$/.test(fname)){
    arr1.push("first name can't be left blank");
}else if(!/^(?=.*[a-z])(?=.*[A-Z])[A-Za-z]{6,8}$/.test(fname)){
    arr1.push("please follow rules and regulations")
}
document.getElementById("fname_errors").innerHTML = arr1.join();


let lname = document.forms["regForm"]["lname"].value;
let arr2 = [];
if(/^$/.test(lname)){
    arr2.push("last name can't be left blank");
}else if(!/^(?=.*[a-z])(?=.*[A-Z])[A-Za-z]{6,8}$/.test(lname)){
    arr2.push("please follow rules and regulations")
}
document.getElementById("lname_errors").innerHTML = arr2.join();


let upwd = document.forms["regForm"]["upwd"].value;
let arr3 = [];
if(/^$/.test(upwd)){
    arr3.push("password can't be left blank");
}else if(!/^(?=.[a-z])(?=.[A-Z])(?=.\d)(?=.[@$!%?&])[A-Za-z\d@$!%?&]{6,8}$/.test(upwd)){
    arr3.push("please follow rules and regulations")
}
document.getElementById("upwd_errors").innerHTML = arr3.join();

let uemail = document.forms["regForm"]["uemail"].value;
let arr4 = [];
if(/^$/.test(upwd)){
    arr4.push("mail can't be left blank");
}else if(!/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(uemail)){
    arr4.push("please follow rules and regulations")
}
document.getElementById("uemail_errors").innerHTML = arr4.join();

let umobile = document.forms["regForm"]["umobile"].value;
let arr5 = [];
if(/^$/.test(umobile)){
    arr5.push("mobile can't be left blank");
}else if(!/^[6-9]\d{9}$/.test(umobile)){
    arr5.push("please follow rules and regulations")
}
document.getElementById("umobile_errors").innerHTML = arr5.join();
return false;
}






