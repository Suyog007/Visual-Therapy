var getColor = (col) => {
    let color = sessionStorage.getItem(col);
    if (color == null)
        return col;
    return color;
};