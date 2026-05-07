$(function(){
    // Check if display is calibrated first
    if(!localStorage.getItem("inchData")){
        window.location = "html/calibration.html";
        return;
    }

    var data = localStorage.getItem("visualdata");
    if(data){
        try {
            data = atob(data);
            userinfo = JSON.parse(data);
            isError = validatePassword(userinfo.username,userinfo.password);
            if(isError){
                localStorage.setItem("userData", JSON.stringify(userinfo));
                window.location = "html/mainPage.html";
            }
        } catch(e) {
            // invalid data, do nothing
        }
    }
});
