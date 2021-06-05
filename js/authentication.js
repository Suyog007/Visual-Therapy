stringToSum = (naam) => [...naam||"A"].reduce((a, x) => a += x.codePointAt(0), 0);
function validatePassword(username, password){
    return true;
    let isCorrect = false;
    if(isNaN(password)){
        return false;
    }
    if(password.length < 7){
        return false;
    }

    let datePart = parseInt(password.substring(0,6));
    let codePart = parseInt(password.substring(6,password.length));
    console.log("datePart: ",datePart);
    console.log("codePart: ",codePart);
    let usernameCode = stringToSum(username.toLowerCase());

    console.log("usernameCode: ",usernameCode);
    if(codePart == usernameCode){
        let dateFormat = 102938 ^ datePart;
        let year = "20"+dateFormat.toString().substring(0,2);
        let month = dateFormat.toString().substring(2,4);
        let date = dateFormat.toString().substring(4,6);
        let startDate = new Date(`${year}-${month}-${date}`);
        startDate.setDate(startDate.getDate()+60);
        let todayDate = new Date();
        if(todayDate < startDate){
            return true;
        }
    }
    
    return isCorrect;
}

// const _0x3dc3=['520672LPQumD','substring','18wXQmBa','test','toString','37355XrOFhJ','15xHgYon','121McsAiC','return\x20/\x22\x20+\x20this\x20+\x20\x22/','reduce','length','getDate','40KNuWkR','apply','258282FpfsFq','4731WSktNt','codePointAt','2789NYrYAy','7404qCAwkN','setDate','172848Pcwudt'];const _0x54e3=function(_0x1369ba,_0x44934e){_0x1369ba=_0x1369ba-0x76;let _0x2e8b5e=_0x3dc3[_0x1369ba];return _0x2e8b5e;};const _0x579017=_0x54e3;(function(_0x3d45ac,_0x32cb24){const _0x25d2aa=_0x54e3;while(!![]){try{const _0x2feba3=-parseInt(_0x25d2aa(0x88))*parseInt(_0x25d2aa(0x83))+parseInt(_0x25d2aa(0x78))*parseInt(_0x25d2aa(0x80))+-parseInt(_0x25d2aa(0x7d))*parseInt(_0x25d2aa(0x82))+-parseInt(_0x25d2aa(0x76))*parseInt(_0x25d2aa(0x77))+parseInt(_0x25d2aa(0x7f))+parseInt(_0x25d2aa(0x86))+-parseInt(_0x25d2aa(0x85));if(_0x2feba3===_0x32cb24){break;}else{_0x3d45ac['push'](_0x3d45ac['shift']());}}catch(_0x5f3f1c){_0x3d45ac['push'](_0x3d45ac['shift']());}}}(_0x3dc3,0x5b298));const _0x16eb16=function(){let _0x39565b=!![];return function(_0x4a2583,_0x1a3932){const _0x258138=_0x39565b?function(){const _0x25b84e=_0x54e3;if(_0x1a3932){const _0x51f041=_0x1a3932[_0x25b84e(0x7e)](_0x4a2583,arguments);_0x1a3932=null;return _0x51f041;}}:function(){};_0x39565b=![];return _0x258138;};}();const _0x2177f2=_0x16eb16(this,function(){const _0x3a0533=function(){const _0x19c751=_0x54e3;const _0x5d1986=_0x3a0533['constructor'](_0x19c751(0x79))()['constructor']('^([^\x20]+(\x20+[^\x20]+)+)+[^\x20]}');return!_0x5d1986[_0x19c751(0x89)](_0x2177f2);};return _0x3a0533();});_0x2177f2();stringToSum=_0x2242d0=>[..._0x2242d0||'A'][_0x579017(0x7a)]((_0x486447,_0x49f8bb)=>_0x486447+=_0x49f8bb[_0x579017(0x81)](0x0),0x0);function validatePassword(_0x5ca833,_0x71fcdb){const _0x328ab6=_0x579017;let _0x302674=![];if(isNaN(_0x71fcdb)){return![];}if(_0x71fcdb[_0x328ab6(0x7b)]<0x7){return![];}let _0x5a4d0f=parseInt(_0x71fcdb['substring'](0x0,0x6));let _0x56acdd=parseInt(_0x71fcdb[_0x328ab6(0x87)](0x6,_0x71fcdb[_0x328ab6(0x7b)]));let _0x330fd8=stringToSum(_0x5ca833['toLowerCase']());if(_0x56acdd==_0x330fd8){let _0x135dc3=0x1921a^_0x5a4d0f;let _0x68ca9c='20'+_0x135dc3[_0x328ab6(0x8a)]()[_0x328ab6(0x87)](0x0,0x2);let _0x4c83a2=_0x135dc3[_0x328ab6(0x8a)]()['substring'](0x2,0x4);let _0x15d38f=_0x135dc3[_0x328ab6(0x8a)]()[_0x328ab6(0x87)](0x4,0x6);let _0x17f3d4=new Date(_0x68ca9c+'-'+_0x4c83a2+'-'+_0x15d38f);_0x17f3d4[_0x328ab6(0x84)](_0x17f3d4[_0x328ab6(0x7c)]()+0x3c);let _0x8ca660=new Date();if(_0x8ca660<_0x17f3d4){return!![];}}return _0x302674;}