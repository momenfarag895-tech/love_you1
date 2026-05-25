// تاريخ بداية العلاقة
const startDate = new Date("2024-11-11");

// العداد
function updateDays(){

    const now = new Date();

    const diff = now - startDate;

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

    document.getElementById("days").innerHTML =
    `❤️ Together For ${days} Days`;
}

updateDays();


// الكتابة المتحركة
const text =
"Having you in my life is the most beautiful thing that ever happened to me ❤️";

let index = 0;

function typeWriter(){

    if(index < text.length){

        document.getElementById("typing").innerHTML += text.charAt(index);

        index++;

        setTimeout(typeWriter,70);
    }
}

typeWriter();


// زرار الموسيقى
const btn = document.getElementById("music-btn");

btn.onclick = function(){

    document.getElementById("music-frame").src =
    "https://www.youtube.com/embed/kQbPoB8H8LQ?autoplay=1&loop=1&playlist=kQbPoB8H8LQ";

    btn.innerHTML = "💖 Playing...";
}