var pi =
    "3.141592653589793238462643383279502884197169399375105820974944592307816406286208998628034825342117067982148086513282306647093844609550582231725359408128481117450284102701938521105559644622948954930381964428810975665933446128475648233786783165271201909145648566923460348610454326648213393607260249141273724587006606315588174881520920962829254091715364367892590360011330530548820466521384146951941511609433057270365759591953092186117381932611793105118548074462379962749567351885752724891227938183";

document.getElementsByTagName("input")[0].focus();

document.getElementById("lose_audio").playbackRate = 3;
document.getElementById("lose_audio").volume = 0.03;

var started = false;
var loose = false;
var training = false;

var index = 0;

var inetervalId;
var time = 0;

var best = localStorage.getItem("best");
var best_time = localStorage.getItem("best_time");
if (best && best_time) display_best();

document.getElementsByTagName("body")[0].addEventListener("keyup", (event) => {
    if ((event.code == "Escape" || event.code == "Space" || event.code == "Enter" || event.code == "NumpadEnter") && (loose || training)) {
        init();
    } else if (training) {
        if (event.key.length == 1) checkNum_training(event.key);
    }
});

document.getElementsByTagName("input")[0].addEventListener("keyup", (event) => {
    if (!started && event.target.value != "") {
        started = true;
        setTimeout(checkNum_test, 400);
        inetervalId = setInterval(chrono, 100);
    }
});

function checkNum_training(char) {
    if (char != pi.slice(index, index + 1)) {
        document.getElementById("lose").innerText = char;
        document.getElementById("lose_audio").play();
    } else {
        document.getElementById("lose").innerText = "";
        document.getElementById("win").innerText = document.getElementById("win").innerText + char;

        if (index - 1 > 0) {
            document.getElementById("nb_dec").innerText = "Décimales réussies : " + (index - 1);
        }

        index++;
        document.getElementById("hint").innerText = pi.slice(index, index + 20);
    }
}

function checkNum_test() {
    let char = document.getElementsByTagName("input")[0].value.slice(0, 1);
    if (char == "") {
        lose();
        document.getElementById("lose").innerText = document.getElementById("win").innerText;
        document.getElementById("win").innerText = "";
    } else {
        if (char != pi.slice(index, index + 1)) {
            lose();
            document.getElementById("lose").innerText = char;
        } else {
            if (index - 1 > 0) {
                document.getElementById("nb_dec").innerText = "Décimales réussies : " + (index - 1);
            }

            document.getElementById("win").innerText = document.getElementById("win").innerText + char;
            document.getElementsByTagName("input")[0].value = document.getElementsByTagName("input")[0].value.slice(1);

            if (document.getElementsByTagName("input")[0].value.length > 15) {
                setTimeout(checkNum_test, 100);
            } else {
                setTimeout(checkNum_test, 400);
            }
        }
    }

    index++;
}

function lose() {
    loose = true;

    document.getElementById("lose_audio").play();

    document.getElementById("retry").style.opacity = 1;
    document.getElementById("hint").innerText = pi.slice(index, index + 6);
    document.getElementsByTagName("input")[0].value = "";
    document.getElementsByTagName("input")[0].style.display = "none";

    clearInterval(inetervalId);

    if (!best || !best_time || index - 2 > best) {
        if (index - 2 > best) {
            document.getElementsByClassName("new_best")[0].classList.add("active");
            setTimeout(() => {
                document.getElementsByClassName("new_best")[0].classList.remove("active");
            }, 2000);
        }

        localStorage.setItem("best", index - 2);
        localStorage.setItem("best_time", time / 10);
        best = index - 2;
        best_time = time / 10;
        display_best();
    }
}

function display_best() {
    if (best > 0) document.getElementById("best").innerText = "Meilleur score : " + best + " (" + best_time + "s)";
}

function init() {
    if (training) {
        document.getElementById("retry").style.opacity = 1;
        document.getElementById("retry").innerText = "Restart";
        document.getElementsByTagName("input")[0].style.display = "none";
        document.getElementById("time").innerHTML = "&nbsp;";
        document.getElementById("best").innerHTML = "&nbsp;";
        document.getElementById("hint").innerText = pi.slice(0, 20);
    } else {
        display_best();
        document.getElementById("retry").style.opacity = 0;
        document.getElementById("retry").innerText = "Retry";
        document.getElementsByTagName("input")[0].style.display = "block";
        document.getElementsByTagName("input")[0].value = "";
        setTimeout(() => {
            document.getElementsByTagName("input")[0].focus();
        }, 100);

        document.getElementById("time").innerText = "Temps : 0s";
        time = 0;
        document.getElementById("hint").innerText = "";
    }

    document.getElementById("win").innerText = "";
    document.getElementById("lose").innerText = "";

    document.getElementById("nb_dec").innerText = "Décimales réussies : 0";

    started = false;
    loose = false;
    index = 0;
}

document.getElementById("retry").addEventListener("click", init);

document.getElementsByClassName("numbers")[0].addEventListener("click", () => {
    document.getElementsByTagName("input")[0].focus();
});

document.getElementsByTagName("body")[0].addEventListener("click", () => {
    document.getElementsByTagName("input")[0].focus();
});

function chrono() {
    time += 1;
    let time_str = time / 10;
    if (time_str % 1 == 0) {
        time_str = time_str + ".0";
    }

    document.getElementById("time").innerText = "Temps : " + time_str + "s";
}

document.getElementById("mode_checkbox").addEventListener("change", (event) => {
    training = event.target.checked;
    init();
});
