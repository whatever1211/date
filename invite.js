function createInvitation(){

    const afternoon =
        document.getElementById('afternoon').value;

    const dinner =
        document.getElementById('dinner').value;

    const evening =
        document.getElementById('evening').value;

    if(!afternoon || !dinner || !evening){

        alert("Choose all activities first 💖");

        return;
    }

    document.getElementById('resultAfternoon').innerHTML =
        afternoon;

    document.getElementById('resultDinner').innerHTML =
        dinner;

    document.getElementById('resultEvening').innerHTML =
        evening;

    document.getElementById('page1')
        .classList.replace('active','hidden');

    document.getElementById('page2')
        .classList.replace('hidden','active');
}

function goBack(){

    document.getElementById('page2')
        .classList.replace('active','hidden');

    document.getElementById('page1')
        .classList.replace('hidden','active');
}

function acceptDate(){

    alert(
`💖 DATE CONFIRMED 💖

Sunday is officially ours now ✨`
    );
}

/* STARS */

for(let i=0;i<120;i++){

    const star = document.createElement('div');

    star.classList.add('star');

    star.style.left = Math.random()*100 + '%';

    star.style.top = Math.random()*100 + '%';

    star.style.animationDelay =
        Math.random()*3 + 's';

    star.style.opacity = Math.random();

    document.body.appendChild(star);
}

/* HEARTS */

function createHeartTwo(){

    const heart = document.createElement('div');

    heart.classList.add('heart');

    heart.innerHTML = '❤';

    heart.style.left =
        Math.random()*100 + 'vw';

    heart.style.fontSize =
        (Math.random()*20 + 10) + 'px';

    heart.style.animationDuration =
        (Math.random()*6 + 6) + 's';

    document.body.appendChild(heart);

    setTimeout(()=>{
        heart.remove();
    },12000);
}

setInterval(createHeartTwo,500);