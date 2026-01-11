document.getElementById("calculateBtn").addEventListener("click", ()=> {

  let weight = document.getElementById("weight").value;
  let height = document.getElementById("height").value;
  let error = document.getElementById("error");
  let result = document.getElementById("result");
  let category = document.getElementById("category");

  error.innerText = "";
  result.innerText = "";
  category.innerText = "";


  if (weight === "" || height === "" || weight <= 0 || height <= 0) {
    error.innerText = "Please enter valid weight and height";
    return;
  }

  
  height = height / 100;

  let bmi = weight / (height * height);

  result.innerText = "Your BMI is: " + bmi;

  if (bmi < 18.5) {
    category.innerText = "Category: Underweight";
  } else if (bmi >= 18.5 && bmi < 25) {
    category.innerText = "Category: Normal";
  } else if (bmi >= 25 && bmi < 30) {
    category.innerText = "Category: Overweight";
  } 
});
