const fs = require('fs');
$(function(){
    var possibleUserData = localStorage.getItem("userData");
    const content = fs.readFile('visualdata', {encoding:'utf8', flag:'r'},
    function(err, data){
        if(err){
            //do nothing
        }
        else{
            console.log(data);
            data = atob(data);
            console.log(data);
            userinfo = JSON.parse(data);
            console.log(userinfo);
            isError = validatePassword(userinfo.username,userinfo.password);
            if(isError){
                localStorage.setItem("userData", userinfo);
                window.location = "html/themePage.html";
            }
        }
    });
});