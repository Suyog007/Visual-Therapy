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
            isError = validatePassword($("#username").val(),$("#password").val());
            if(!isError){
                window.location = "index.html";
            }
            else{
                localStorage.setItem("userData", userdata);
                window.location = "html/themePage.html";
            }
        }
    });
});