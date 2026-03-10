const clickToBtn = () => {
    const number = Math.ceil(Math.random()*100);
    console.log(number);
    localStorage.setItem("number",number)
}

const getNumberFormSL = () => {
    const number = localStorage.getItem("number")
    console.log("Number is - ", number)
}