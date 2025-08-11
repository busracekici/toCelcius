const btn = document.getElementById("btn");
const sonuc = document.getElementById("sonuc");

function toCelcius(Fahrenheit) {
  return (5 / 9) * (Fahrenheit - 32);
}

btn.addEventListener("click", () => {
  const degreeInput = document.getElementById("degree").value;

  if (degreeInput === "") {
    sonuc.textContent = "Lütfen geçerli bir sayı giriniz";
  } else {
    const result = toCelcius(parseFloat(degreeInput));
    sonuc.textContent = `Sonuç: ${result.toFixed(2)}`;
  }
});
