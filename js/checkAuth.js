const fs = require('fs');
$(function(){
    var possibleUserData = localStorage.getItem("userData");
    const content = fs.readFile('visualdata', {encoding:'utf8', flag:'r'},
    function(err, data){
        if(err){
            //do nothing
        }
        else{
            data = atob(data);
            userinfo = JSON.parse(data);
            isError = validatePassword(userinfo.username,userinfo.password);
            if(isError){
                localStorage.setItem("userData", userinfo);
                window.location = "html/themePage.html";
            }
        }
    });
});