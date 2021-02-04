var modal = document.getElementById('id01');

// When the user clicks anywhere outside of the modal, close it
window.onclick = function(event) {
    if (event.target == modal) {
        document.getElementById('button').style.visibility = 'visible';
        modal.style.display = "none";
    }
}