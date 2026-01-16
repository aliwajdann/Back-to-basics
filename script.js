document.addEventListener("DOMContentLoaded", () => {
    let array = JSON.parse(localStorage.getItem("array")) || [
        { text: "yo", completed: false },
        { text: "hey", completed: false }
    ];


    const localFunc = (() => {
        localStorage.setItem("array", JSON.stringify(array))
        // let newArray = localStorage.getItem("array")
        // const newData = JSON.parse(newArray)
        // alert(newData[1].text)
    })
    localFunc()



    let btn = document.querySelector(".btn")

    const cont = document.querySelector(".cont");
    const render = (() => {
        cont.innerHTML = "";
        if (cont) {
            array.forEach((value, index) => {
                const text = document.createElement("li");
                const del = document.createElement("button");
                const div = document.createElement("div");
                const done = document.createElement("div");

                text.textContent = value.text;

                if (value.completed) {
                    text.style.textDecoration = "line-through";
                }

                del.textContent = "Delete";
                done.textContent = value.completed ? "Undo" : "Done";


                del.addEventListener("click", () => {
                    array.splice(index, 1);
                    render();
                });
                done.addEventListener("click", () => {
                    array[index].completed = !array[index].completed;
                    render();
                });


                del.className = "del"
                div.className = "div"
                div.appendChild(text);
                div.appendChild(del);
                div.appendChild(done);
                cont.appendChild(div);
            });
        } else {
            console.error("Element with class '.cont' not found!");
        }
    });

    render();
    btn.addEventListener("click", () => {
        let input = document.querySelector(".input")
        array.push({ text: input.value, completed: false })
        localFunc()
        render();
    })

})