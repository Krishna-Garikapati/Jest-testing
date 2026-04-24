# 🧪 Jest Testing Practice

## 📌 Overview

This project demonstrates how to write unit tests in JavaScript using **Jest**. It follows a professional folder structure by separating source code and test files.

---

## 📁 Project Structure

```
project/
├── src/
│   └── utils.js
├── tests/
│   └── utils.test.js
├── package.json
└── README.md
```

---

## 🚀 Features

* Unit testing using Jest
* Separate test files for clean architecture
* Covers multiple test cases (normal, edge, negative)

---

## ⚙️ Installation

Initialize project:
pnpm init

Install dependencies:
pnpm add -D jest
```

## ▶️ Running Tests

```
pnpm test
```

---

## 🧠 Example Function

```js
function isEven(num) {
  return num % 2 === 0;
}
```

---

## 🧪 Example Test

```js
test("returns true for even number", () => {
  expect(isEven(4)).toBe(true);
});
```

---

## 💡 What I Learned

* Writing unit tests using Jest
* Using `describe`, `test`, and `expect`
* Testing edge cases and different scenarios
* Organizing tests in separate folders

---

## 🎯 Conclusion

Jest helps ensure code reliability by automatically testing functions and catching errors early. It is an essential tool for modern JavaScript development.

---
