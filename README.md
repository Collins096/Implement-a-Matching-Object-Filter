# Matching Object Filter

## Project Overview

This project implements a JavaScript function called `whatIsInAName()` that filters an array of objects and returns only the objects that contain all the key-value pairs specified in a source object.

The function checks each object in the collection and ensures that:

* Every key in the source object exists in the current object.
* The value associated with each key matches exactly.
* Only objects that satisfy all conditions are included in the returned array.

---

## Problem Statement

Given:

* An array of objects (`collection`)
* A source object (`source`)

Return a new array containing only the objects that have all the key-value pairs present in the source object.

### Example

```javascript
whatIsInAName(
  [
    { first: "Romeo", last: "Montague" },
    { first: "Mercutio", last: null },
    { first: "Tybalt", last: "Capulet" }
  ],
  { last: "Capulet" }
);
```

### Output

```javascript
[
  { first: "Tybalt", last: "Capulet" }
]
```

---

## Solution

```javascript
function whatIsInAName(collection, source) {
  const keys = Object.keys(source);

  return collection.filter(obj => {
    return keys.every(key => {
      return obj.hasOwnProperty(key) && obj[key] === source[key];
    });
  });
}
```

---

## How the Solution Works

### Step 1: Extract Source Keys

```javascript
const keys = Object.keys(source);
```

This creates an array containing all property names from the source object.

Example:

```javascript
const source = {
  apple: 1,
  bat: 2
};

const keys = Object.keys(source);

console.log(keys);
```

Output:

```javascript
["apple", "bat"]
```

---

### Step 2: Filter the Collection

```javascript
collection.filter(obj => {
  // check if object matches source
});
```

The `filter()` method creates a new array containing only the objects that pass the test.

---

### Step 3: Verify Every Required Property

```javascript
keys.every(key => {
  return obj.hasOwnProperty(key) &&
         obj[key] === source[key];
});
```

For each key:

1. Check if the property exists.
2. Compare the values.
3. Return `true` only if all properties match.

---

## Example Walkthrough

### Input

```javascript
const collection = [
  { apple: 1, bat: 2 },
  { apple: 1 },
  { apple: 1, bat: 2, cookie: 2 }
];

const source = {
  apple: 1,
  bat: 2
};
```

### Evaluation

Object 1:

```javascript
{ apple: 1, bat: 2 }
```

* apple matches ✅
* bat matches ✅

Included.

Object 2:

```javascript
{ apple: 1 }
```

* apple matches ✅
* bat missing ❌

Excluded.

Object 3:

```javascript
{ apple: 1, bat: 2, cookie: 2 }
```

* apple matches ✅
* bat matches ✅

Included.

### Result

```javascript
[
  { apple: 1, bat: 2 },
  { apple: 1, bat: 2, cookie: 2 }
]
```

---

## JavaScript Concepts Used

### 1. Object.keys()

Returns an array of an object's property names.

```javascript
Object.keys({ a: 1, b: 2 });
```

Output:

```javascript
["a", "b"]
```

---

### 2. Array.filter()

Creates a new array with elements that pass a specified test.

```javascript
const numbers = [1, 2, 3, 4];

const result = numbers.filter(num => num > 2);

console.log(result);
```

Output:

```javascript
[3, 4]
```

---

### 3. Array.every()

Checks whether all elements satisfy a condition.

```javascript
const numbers = [2, 4, 6];

const result = numbers.every(num => num % 2 === 0);

console.log(result);
```

Output:

```javascript
true
```

---

### 4. hasOwnProperty()

Checks whether an object contains a specific property.

```javascript
const person = {
  name: "Collins"
};

console.log(person.hasOwnProperty("name"));
```

Output:

```javascript
true
```

---

## Time Complexity

### Object Key Extraction

```javascript
Object.keys(source)
```

Time Complexity:

```text
O(k)
```

where `k` is the number of keys in the source object.

### Filtering and Matching

For each object in the collection, every source key is checked.

Time Complexity:

```text
O(n × k)
```

Where:

* `n` = number of objects in the collection
* `k` = number of keys in the source object

---

## Test Cases

### Test Case 1

```javascript
whatIsInAName(
  [
    { first: "Romeo", last: "Montague" },
    { first: "Mercutio", last: null },
    { first: "Tybalt", last: "Capulet" }
  ],
  { last: "Capulet" }
);
```

Output:

```javascript
[
  { first: "Tybalt", last: "Capulet" }
]
```

---

### Test Case 2

```javascript
whatIsInAName(
  [
    { apple: 1 },
    { apple: 1 },
    { apple: 1, bat: 2 }
  ],
  { apple: 1 }
);
```

Output:

```javascript
[
  { apple: 1 },
  { apple: 1 },
  { apple: 1, bat: 2 }
]
```

---

### Test Case 3

```javascript
whatIsInAName(
  [
    { apple: 1, bat: 2 },
    { bat: 2 },
    { apple: 1, bat: 2, cookie: 2 }
  ],
  { apple: 1, bat: 2 }
);
```

Output:

```javascript
[
  { apple: 1, bat: 2 },
  { apple: 1, bat: 2, cookie: 2 }
]
```

---

## Key Learning Outcomes

By completing this project, you learn how to:

* Work with arrays of objects.
* Extract object properties using `Object.keys()`.
* Filter arrays using `Array.filter()`.
* Validate conditions using `Array.every()`.
* Check object properties using `hasOwnProperty()`.
* Build reusable object-matching logic.
* Combine multiple JavaScript methods to solve real-world data filtering problems.

---

## Author

**Collins Mwangi Nyanchiri**

Software Engineering Graduate | JavaScript Learner | Web Development Enthusiast
