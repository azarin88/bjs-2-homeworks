function compareArrays(arr1, arr2) {
  return (
    arr1.length === arr2.length && arr1.every((item, i) => item === arr2[i])
  );
}

function getUsersNamesInAgeRange(users, gender) {
  return users
    .filter((user) => user.gender === gender)
    .map((user) => user.age)
    .reduce(
      (sum, age, i, arr) =>
        i === arr.length - 1 ? (sum + age) / arr.length : sum + age,
      0,
    );
}
