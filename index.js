const CORRECT_PIN = "1111";
let balance = 1000;
let attempts = 3;
let pinVerified = false;

let accessPassword = prompt("შეიყვანეთ პაროლი:");

if (accessPassword === "geolabreact123") {
  console.log("შეხვედით ანგარიშზე");
} else {
  console.log("პაროლი არასწორია!");
}

let sumOfEvens = 0;

console.log("--- ლუწი რიცხვები და შეკრების პროცესი ---");

for (let i = 2; i <= 20; i += 2) {
  console.log(`მიმდინარე ლუწი რიცხვი: ${i}`);
  sumOfEvens += i;
  console.log(`მიმდინარე ჯამი: ${sumOfEvens}`);
  console.log("---");
}

console.log("საბოლოო ჯამი 1-დან 20-ის ჩათვლით ლუწი რიცხვებისთვის:", sumOfEvens);

while (attempts > 0 && !pinVerified) {
  let userPin = prompt(`შეიყვანეთ PIN კოდი (დარჩენილია ${attempts} მცდელობა):`);

  if (userPin === CORRECT_PIN) {
    pinVerified = true;
    alert("PIN კოდი სწორია. კეთილი იყოს თქვენი მობრძანება!");
  } else {
    attempts--;
    if (attempts > 0) {
      alert(
        `არასწორი PIN კოდი. გთხოვთ, სცადოთ ხელახლა. დარჩა ${attempts} მცდელობა.`
      );
    } else {
      alert(
        "PIN კოდის შეყვანის მცდელობები ამოიწურა. თქვენი ბარათი დაბლოკილია."
      );
    }
  }
}

if (pinVerified) {
  let isRunning = true;

  while (isRunning) {
    let userChoice = prompt(
      "აირჩიე ოპერაცია:\n1 - შეამოწმე ბალანსი\n2 - შეტანა\n3 - გატანა\n4 - გამოსვლა"
    );

    switch (userChoice) {
      case "1":
        alert("თქვენი ამჟამინდელი ბალანსია: " + balance + " ლარი.");
        break;

      case "2":
        let depositAmount = +prompt("შეიყვანეთ დასამატებელი თანხა:");

        if (depositAmount > 0) {
          balance += depositAmount;
          alert(
            "წარმატებით შეიტანეთ. განახლებული ბალანსი: " + balance + " ლარი."
          );
        } else {
          alert("შეცდომა: თანხის შეტანა უნდა იყოს დადებითი რიცხვი.");
        }
        break;

      case "3":
        let withdrawAmount = +prompt("შეიყვანეთ გასატანი თანხა:");

        if (withdrawAmount > 0 && withdrawAmount <= balance) {
          balance -= withdrawAmount;
          alert(
            "წარმატებით გაიტანეთ. განახლებული ბალანსი: " + balance + " ლარი."
          );
        } else if (withdrawAmount > balance) {
          alert("შეცდომა: არასაკმარისი თანხა ბალანსზე.");
        } else {
          alert("შეცდომა: გასატანი თანხა უნდა იყოს დადებითი რიცხვი.");
        }
        break;

      case "4":
        isRunning = false;
        alert("გმადლობთ, რომ ისარგებლეთ ჩვენი ბანკომატით. ნახვამდის!");
        break;

      default:
        alert("არასწორი არჩევანი. გთხოვთ, აირჩიოთ 1, 2, 3 ან 4.");
        break;
    }
  }
}

console.log("პროგრამის შესრულება დასრულდა.");
