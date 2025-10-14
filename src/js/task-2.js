const randomDelay = (value) => {
  const delay = Math.floor(Math.random() * 4000) + 1000;
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(`${value}, його було виконано за ${delay}ms`);
    }, delay);
  });
};
const promises = [
  randomDelay("проміс 1"),
  randomDelay("проміс 2"),
  randomDelay("проміс 3"),
  randomDelay("проміс 4"),
  randomDelay("проміс 5"),
];

Promise.race(promises)
  .then((result) => {
    console.log("Найшвидший проміс:");
    console.log(result);
  })
  .catch((error) => console.error(error));
