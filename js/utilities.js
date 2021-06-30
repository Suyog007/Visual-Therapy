var getColor = (col) => {
    let color = sessionStorage.getItem(col);
    if (color == null)
        return col;
    return color;
};

var getFontSize = (mm) => {
    let inchData = parseInt(localStorage.getItem("inchData"));
    let mmData = inchData/25.4;
    mm *= 1.5;
    return ((parseInt(mm) * mmData )+"px");
}