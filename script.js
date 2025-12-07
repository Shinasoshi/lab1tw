   
    function addMovie() {
        var title = document.getElementById("title").value
        var year = document.getElementById("year").value
        var actors = document.getElementById("actors").value
        if (title == "") {
            alert("Title field can not be empty!")
            return
        }
        
        if (year == "") {
            alert("Year field can not be empty!")
            return
        }
        
        if (actors == "") {
            alert("Actors field can not be empty!")
            return
        }
        console.log(title + ", " + year + ", " + actors)

        var li = document.createElement("li");
        li.innerHTML = "<input type='checkbox'> " + title + ", " + year + ", " + actors;

        document.getElementById("list").appendChild(li);

    }

    function deleteMovies() {
        var checkedBoxes = document.querySelectorAll("input[type='checkbox']:checked");
        for (let i = 0; i < checkedBoxes.length; i++) {
            document.getElementById("list").removeChild(checkedBoxes[i].parentNode)
        }
    }