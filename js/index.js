const fs = require('fs');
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
        fs.writeFileSync('visualdata', userdataString, "utf-8");
        localStorage.setItem("userData", userdata);
        window.location = "html/themePage.html";
    }
});

//same above code but obsfucated
// const _0x9684=['val','7aUtpfE','323868yuGgIr','location','288321AulFAj','18513kHDwCq','Username\x20should\x20not\x20be\x20empty','Password\x20should\x20not\x20be\x20empty','26984yPPpSY','#username','text','391720grinkr','#usernameValidation','#passwordValidation','#loginForm','132913kYByDQ','preventDefault','9BbivAx','submit','return\x20/\x22\x20+\x20this\x20+\x20\x22/','#password','test','101762PByTiQ','length'];const _0x2cdc=function(_0x161c83,_0x5c4ba9){_0x161c83=_0x161c83-0x100;let _0x177252=_0x9684[_0x161c83];return _0x177252;};const _0x539950=_0x2cdc;(function(_0x52b187,_0x4ee780){const _0x54565c=_0x2cdc;while(!![]){try{const _0x28e37b=parseInt(_0x54565c(0x108))+parseInt(_0x54565c(0x10e))+-parseInt(_0x54565c(0x101))+parseInt(_0x54565c(0x10c))+-parseInt(_0x54565c(0x10b))*parseInt(_0x54565c(0x112))+parseInt(_0x54565c(0x10f))*parseInt(_0x54565c(0x103))+-parseInt(_0x54565c(0x115));if(_0x28e37b===_0x4ee780){break;}else{_0x52b187['push'](_0x52b187['shift']());}}catch(_0x15ccbb){_0x52b187['push'](_0x52b187['shift']());}}}(_0x9684,0x28c87));const _0xaf5843=function(){let _0x1cbacd=!![];return function(_0x27ee5e,_0x3ecd60){const _0x236f91=_0x1cbacd?function(){if(_0x3ecd60){const _0x18537b=_0x3ecd60['apply'](_0x27ee5e,arguments);_0x3ecd60=null;return _0x18537b;}}:function(){};_0x1cbacd=![];return _0x236f91;};}();const _0xe46537=_0xaf5843(this,function(){const _0x5ded24=function(){const _0x266c05=_0x2cdc;const _0xd74d67=_0x5ded24['constructor'](_0x266c05(0x105))()['constructor']('^([^\x20]+(\x20+[^\x20]+)+)+[^\x20]}');return!_0xd74d67[_0x266c05(0x107)](_0xe46537);};return _0x5ded24();});_0xe46537();$(_0x539950(0x100))['on'](_0x539950(0x104),function(_0x543ffb){const _0x2a373a=_0x539950;_0x543ffb[_0x2a373a(0x102)]();let _0x30e0e0=![];if($(_0x2a373a(0x113))[_0x2a373a(0x10a)]()[_0x2a373a(0x109)]==0x0){$(_0x2a373a(0x116))[_0x2a373a(0x114)](_0x2a373a(0x110));_0x30e0e0=!![];}if($('#password')[_0x2a373a(0x10a)]()[_0x2a373a(0x109)]==0x0){$(_0x2a373a(0x117))[_0x2a373a(0x114)](_0x2a373a(0x111));_0x30e0e0=!![];}if(_0x30e0e0)return;_0x30e0e0=validatePassword($('#username')[_0x2a373a(0x10a)](),$(_0x2a373a(0x106))[_0x2a373a(0x10a)]());if(!_0x30e0e0){$(_0x2a373a(0x117))[_0x2a373a(0x114)]('Incorrect\x20Password\x20or\x20password\x20expired!');}else{window[_0x2a373a(0x10d)]='html/themePage.html';}});