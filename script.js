const text = ["Web Developer", "BCA Student", "Internship Ready"];
let i = 0;
let j = 0;
let isDeleting = false;

const el = document.getElementById("typing");

function type() {
    if (!el) return;

    let current = text[i];

    el.textContent = current.substring(0, j);

    if (!isDeleting) j++;
    else j--;

    if (j === current.length) {
        isDeleting = true;
        setTimeout(type, 1000);
        return;
    }

    if (j === 0) {
        isDeleting = false;
        i = (i + 1) % text.length;
    }

    setTimeout(type, isDeleting ? 50 : 100);
}

type();