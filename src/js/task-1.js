const delayedPromise = (value, delay) => {
  return new Promise((resolve) => {
    setTimeout(() => resolve(value), delay);
  });
};

const promises = [
  delayedPromise("Перший проміс", 1000),
  delayedPromise("Другий проміс", 500),
  delayedPromise("Третій проміс", 1700),
  delayedPromise("Четвертий проміс", 4000),
  delayedPromise("П'ятий проміс", 900),
];

Promise.all(promises)
  .then((results) => {
    console.log("Усі проміси виконалися");
    console.log(results);
  })
  .catch((error) => {
    console.error("ERROR", error);
  });
