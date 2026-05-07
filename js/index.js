
$("#loginForm").on("submit", function(e){
    e.preventDefault();
    let isError = false;
    if($("#username").val().length == 0){
        $("#usernameValidation").text("Username should not be empty");
        isError=true;
    }
    if($("#password").val().length == 0){
        $("#passwordValidation").text("Password should not be empty");
        isError=true;
    }
    if(isError)
        return;
    isError = validatePassword($("#username").val(),$("#password").val());
    if(!isError){
        $("#passwordValidation").text("Incorrect Password or password expired!");
    }
    else{
        let userdata = { username: $("#username").val(), password: $("#password").val()};
        console.log(userdata);
        console.log(JSON.stringify(userdata));
        userdataString = btoa(JSON.stringify(userdata));
        localStorage.setItem("visualdata", userdataString);
        localStorage.setItem("userData", JSON.stringify(userdata));
        window.location = "html/themePage.html";
    }
});
