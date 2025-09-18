function call(){
    let va11 = Number(document.getElementById("va11").value);
    let va12 = Number(document.getElementById("va12").value);

    document.getElementById("result").innerHTML = "";

    for(let va13 = 1; va13 <= va12; va13++){
        document.getElementById("result").innerHTML += `${va11} x    ${va13} = ${va11 * va13} <br>`;
    }
}
