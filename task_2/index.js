function checkEmail(email) {
  // Перший символ — лише латинська літера або цифра
  // Далі — латинські літери, цифри, "_", але не "--"
  // Знак "@", домен, крапка, домен верхнього рівня
  const pattern = /^[A-Za-z0-9][A-Za-z0-9_]*(?:-[A-Za-z0-9_]+)*@[A-Za-z0-9]+\.[A-Za-z]{2,}$/;

  if (pattern.test(email)) {
    console.log("Email is correct!");
  } else {
    console.log("Email is not correct!");
  }
}

// Тести з умови
checkEmail('my_mail@gmail.com');   // Email is correct!
checkEmail('#my_mail@gmail.com');  // Email is not correct!
checkEmail('my_ma--il@gmail.com'); // Email is not correct!

// Додаткові тести
checkEmail('user123@domain.ua');   // Email is correct!
checkEmail('_user@domain.com');    // Email is not correct!
checkEmail('user-name@domain.com'); // Email is correct!
