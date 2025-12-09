const login = "qwerty123";
const password = "11223344";
const userLogin = prompt("Введіть логін");
const userPassword = prompt("Введіть пароль");

let counter = 0;

if (counter === 3) {
  console.log("Заблоковано");
} else {
  if (login === userLogin && password === userPassword) {
    console.log("Вхід");
  } else {
    counter = counter + 1;
    // counter +=1;
    console.log("Спробуйте ще раз");
  }
}
