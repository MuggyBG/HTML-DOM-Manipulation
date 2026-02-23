
//abcd
const para1 = document.createElement("p")
para1.innerText = "ERIC ARTHUR BLAIR was born in British India in 1903, the son of a Civil Servant working in the Opium Department."
const para2 = document.createElement("p")
para2.innerText = "He attended Eton, but his family could not pay for university, so in 1922 he joined the Indian Imperial Police."
const para3 = document.createElement("p")
para3.innerText = "He came to hate imperialism, and when he returned to England in 1927 he decided to resign and become a writer."
const para4 = document.createElement("p")
para4.innerText = "In the spring of 1928, he moved to Paris, hoping to make a living as a freelance writer"
const para5 = document.createElement("p")
para5.innerText = "His lack of success reduced Blair to taking menial jobs as a dishwasher for a few weeks, principally in a fashionable hotel (the Hotel X), which he later described in his fi rst book, Down and Out in Paris and London. Ill and penniless, he moved back to England in 1929."

document.getElementById("title1").innerHTML = para1.innerText
document.getElementById("title2").innerHTML = para2.innerText
document.getElementById("title3").innerHTML = para3.innerText
document.getElementById("title4").innerHTML = para4.innerText
document.getElementById("title5").innerHTML = para5.innerText

//efg
function showTheText() {
    const txt1 = document.createElement("p")
    txt1.innerText = "ERIC ARTHUR BLAIR was born in British India in 1903, the son of a Civil Servant working in the Opium Department."
    txt1.innerText = txt1.innerText.split("").reverse().join("")
    const txt2 = document.createElement("p")
    txt2.innerText = "He attended Eton, but his family could not pay for university, so in 1922 he joined the Indian Imperial Police."
    txt2.innerText = txt2.innerText.split("").reverse().join("")
    const txt3 = document.createElement("p")
    txt3.innerText = "He came to hate imperialism, and when he returned to England in 1927 he decided to resign and become a writer."
    txt3.innerText = txt3.innerText.split("").reverse().join("")

    document.getElementById("titl1").innerHTML = txt1.innerText
    document.getElementById("titl2").innerHTML = txt2.innerText
    document.getElementById("titl3").innerHTML = txt3.innerText
}
function color() {
    const headerThree = partEFG.querySelectorAll('h3')
    headerThree.forEach(h3 => {
        h3.style.color = 'blue'
}) }
function topColor(){
    const headerThree = partABCD.querySelectorAll('h3');
    headerThree.forEach(h3 => {
        h3.style.color = 'red'
    })
}
