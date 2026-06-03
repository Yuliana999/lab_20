function validateCardNumber(cardNumber) {
  const pattern = /^[45]\d{15}$/;

  if (pattern.test(cardNumber)) {
    console.log(`${cardNumber} — номер картки валідний`);
    return true;
  } else {
    console.log(`${cardNumber} — номер картки невалідний`);
    return false;
  }
}

// Тести
validateCardNumber("4111111111111111"); // true — починається з 4, 16 цифр
validateCardNumber("5500005555555559"); // true — починається з 5, 16 цифр
validateCardNumber("6111111111111111"); // false — починається з 6
validateCardNumber("41111111111111");   // false — лише 14 цифр
validateCardNumber("4111111111111111a"); // false — є буква
