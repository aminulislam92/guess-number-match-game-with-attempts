const form1 = document.getElementById("nameInputFormOne");
const errorMessage = document.querySelectorAll(".errorMessage");

const form2 = document.getElementById("nameInputFormTwo");
const playerOne = document.getElementById("playerOne");

const form3 = document.getElementById("nameInputFormThree");
const form4 = document.getElementById("nameInputFormFour");
const playerTwo = document.getElementById("playerTwo");
const hints =document.getElementById("hints")

const win = document.getElementById("win");
const winHeader = document.getElementById("winHeader");
const counter = document.querySelectorAll("span");


let nameOne = "",
  nameTwo = "",
  numberOne = "",
  numberTwo = "";
arrValue = [];

const submitOne = (e) => {
  e.preventDefault();
  nameOne = e.target.elements["nameOne"].value.trim();
  if (nameOne === "") {
    errorMessage[0].innerText = `Please enter your name!`;
    return;
  }
  if (nameOne.length < 3) {
    errorMessage[0].innerText = `Please enter more than 3 charachters!`;
    return;
  }
  if (nameOne.length > 12) {
    errorMessage[0].innerText = `Please enter less than 13 charachters!`;
    return;
  }

  errorMessage[0].innerText = ``;
  playerOne.innerText = `Welcome ${nameOne}`;
  form1.classList.add("hidden");
  form2.classList.remove("hidden");
  form1.reset();
};

//
const submitTwo = (e) => {
  e.preventDefault();
  numberOne = e.target.elements["numberOne"].value.trim();
  if (numberOne === "") {
    errorMessage[1].innerText = `Please enter a number`;
    return;
  }
  if (numberOne < 1 || numberOne > 11) {
    errorMessage[1].innerText = `Please enter a number amoung (1-10). `;
    return;
  }
  errorMessage[1].innerText = ``;
  form2.classList.add("hidden");
  form3.classList.remove("hidden");
  form2.reset()
};
//
const submitThree = (e) => {
  e.preventDefault();
  nameTwo = e.target.elements["nameTwo"].value.trim();
  if (nameTwo === "") {
    errorMessage[2].innerText = `Please enter your name!`;
    return;
  }
  if (nameTwo.length < 3) {
    errorMessage[2].innerText = `Please enter more than 3 charachters!`;
    return;
  }
  if (nameTwo.length > 12) {
    errorMessage[2].innerText = `Please enter less than 13 charachters!`;
    return;
  }

  errorMessage[2].innerText = ``;
  playerTwo.innerText = `Welcome ${nameTwo}`;
  form3.classList.add("hidden");
  form4.classList.remove("hidden");
  form3.reset()
};

//
let count = 5;
const submitFour = (e) => {
  e.preventDefault();
  numberTwo = e.target.elements["numberTwo"].value.trim();
  num = Number(numberTwo);

  if (numberTwo === "") {
    errorMessage[3].innerText = `Please enter a number`;
    return;
  }
  if (numberTwo < 1 || numberTwo > 11) {
    errorMessage[3].innerText = `Please enter a number amoung (1-10). `;
    return;
  }
  arrValue.push(num);
  if (Number(numberOne) === Number(numberTwo)) {
    errorMessage[3].innerText = ``;
    form4.classList.add("hidden");
    win.classList.remove("hidden");
    form4.reset();
    win.innerHTML = ` 
     
        <div class="text-center">
            <img src="https://media.tenor.com/UqQVKN1uA94AAAAm/stalart.webp" class="w-15 h-15 object-contain mx-auto" />
        </div>
        <h2 class="wave-text text-4xl font-light text-amber-500">
            <span>P</span>
            <span>L</span>
            <span>A</span>
            <span>Y</span>
            <span>E</span>
            <span>R</span>
            <span></span>
            <span>T</span>
            <span>W</span>
            <span>O</span>
        </h2>
        <h3 class=" aminul2 text-5xl mb-5 text-white font-bold">WOW! <br />Congratutations</h3>
        <p class="typewriter-animation cursor text-2xl text-blue-700 font-semibold">${nameTwo} has been won the game!</p>
        <p class="aminul text-2xl font-semibold">${nameTwo} have got it!</p>
        <div class="absolute -bottom-9 -left-15">
            <img src="https://cdn.pixabay.com/animation/2024/07/16/16/50/16-50-52-689_512.gif"
                class="w-50 h-50 object-contain mx-auto" />
        </div>

        <div class="absolute -bottom-12 -right-11">
            <img src="https://cdn.pixabay.com/animation/2024/07/16/16/50/16-50-52-689_512.gif"
                class="w-50 h-50 object-contain mx-auto -rotate-73" />
        </div>
        

        <div class="absolute -top-11 -left-12">
            <img src="https://cdn.pixabay.com/animation/2024/07/16/16/50/16-50-52-689_512.gif"
                class="w-50 h-50 object-contain mx-auto -rotate-250" />
        </div>

        <div class="absolute -top-12 -right-11">
            <img src="https://cdn.pixabay.com/animation/2024/07/16/16/50/16-50-52-689_512.gif"
                class="w-50 h-50 object-contain mx-auto -rotate-160" />
        </div>
        <button id="resetBtn" class="bg-indigo-600 text-yellow-400 rounded w-[50%] mx-auto py-1 font-semibold text-xl cursor-pointer mt-5 hover:bg-indigo-700 hover:text-white shadow-2xl">Game Start Again</button>
      
      `;
  } else {
    count--;
    counter[0].innerText = count;
    form4.reset();
    errorMessage[3].innerHTML = `You have input wrong: <span class="text-red-500 bg-blue-500 rounded px-2 py-px">${arrValue.map((item) => item)}</span>`;
    if (count < 1) {
      form4.classList.add("hidden");
      win.classList.remove("hidden");
      
      win.innerHTML = `
      <div class="text-center">
            <img src="https://media.tenor.com/UqQVKN1uA94AAAAm/stalart.webp" class="w-15 h-15 object-contain mx-auto" />
        </div>
        <h2 class="wave-text text-4xl font-light text-amber-500">
            <span>P</span>
            <span>L</span>
            <span>A</span>
            <span>Y</span>
            <span>E</span>
            <span>R</span>
            <span></span>
            <span>O</span>
            <span>N</span>
            <span>E</span>
        </h2>
        <h3 class=" aminul2 text-5xl mb-5 text-white font-bold">WOW! <br />Congratutations</h3>
        <p class="typewriter-animation cursor text-2xl text-blue-700 font-semibold">${nameOne} has been won the game!</p>
        <p class="aminul text-2xl font-semibold">${nameOne} have got it!</p>
        <div class="absolute -bottom-9 -left-15">
            <img src="https://cdn.pixabay.com/animation/2024/07/16/16/50/16-50-52-689_512.gif"
                class="w-50 h-50 object-contain mx-auto" />
        </div>

        <div class="absolute -bottom-12 -right-11">
            <img src="https://cdn.pixabay.com/animation/2024/07/16/16/50/16-50-52-689_512.gif"
                class="w-50 h-50 object-contain mx-auto -rotate-73" />
        </div>
        

        <div class="absolute -top-11 -left-12">
            <img src="https://cdn.pixabay.com/animation/2024/07/16/16/50/16-50-52-689_512.gif"
                class="w-50 h-50 object-contain mx-auto -rotate-250" />
        </div>

        <div class="absolute -top-12 -right-11">
            <img src="https://cdn.pixabay.com/animation/2024/07/16/16/50/16-50-52-689_512.gif"
                class="w-50 h-50 object-contain mx-auto -rotate-160" />
        </div>
        <button id="resetBtn" class="bg-indigo-600 text-yellow-400 rounded w-[50%] mx-auto py-1 font-semibold text-xl cursor-pointer mt-5 hover:bg-indigo-700 hover:text-white shadow-2xl">Game Start Again</button>
        
      `;
    }
  }
  if (numberTwo<numberOne) {
      hints.innerText=`Smaller than target number!`
      return;
    }
    if (numberTwo>numberOne) {
      hints.innerText=`Bigger than target number!`
      return;
    }
};
// reset btn
const reset=()=>{
  form1.classList.remove("hidden");
  form2.classList.add("hidden");
  form3.classList.add("hidden");
  form4.classList.add("hidden");
  win.classList.add("hidden");

  nameOne = "",
  nameTwo = "",
  numberOne = "",
  numberTwo = "";
  arrValue = [];
  count = 5;
  counter[0].innerText = count;
  errorMessage.forEach((item) => item.innerText = "");
  hints.innerText = "";
}
win.addEventListener("click", (e) => {
  if (e.target.id === "resetBtn") {
    reset();
  }
});

form1.addEventListener("submit", submitOne);
form2.addEventListener("submit", submitTwo);
form3.addEventListener("submit", submitThree);
form4.addEventListener("submit", submitFour);

