document.getElementById("btn1").onclick = function () {
    location.href = "../html/monocular/monocular.html";
};
document.getElementById("btn0").onclick = function () {
    location.href = "./chart.html";
};
document.getElementById("btn2").onclick = function () {
    location.href = "./mfbf.html";
};
document.getElementById("btn3").onclick = function () {
    location.href = "./anti_suppression.html";
};
document.getElementById("btn4").onclick = function () {
    location.href = "../html/games/gamelist.html";
};


$(function(){
    $("#includedContent").load("../html/BackButtonGeneric.html"); 
  });