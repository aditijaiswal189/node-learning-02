const fs = require("fs");
const superagent = require("superagent");

// fs.readFile("./dog.txt", (err, data) => {
//   console.log(`Breed of dog: ${data}`);

//   //   superagent
//   //     .get(`https://dog.ceo/api/breed/${data}/images/random`)
//   //     .end((err, res) => {
//   //       if (err) {
//   //         console.log(err.message);
//   //       }
//   //       console.log(res.body.message);
//   //       fs.writeFile("dog-img.txt", res.body.message, (err) => {
//   //         console.log("Random dog image saved to file");
//   //       });
//   //     });

//   superagent
//     .get(`https://dog.ceo/api/breed/${data}/images/random`)
//     .then((res) => {
//       console.log(res.body.message);
//       fs.writeFile("dog-img.txt", res.body.message, (err) => {
//         if (err) return console.log(err);
//         console.log("Random dog image saved to file");
//       });
//     })
//     .catch((err) => {
//       console.log(err.message);
//     });
// });

// building promises
const readFilePro = (file) => {
  return new Promise((resolve, reject) => {
    fs.readFile(file, (err, data) => {
      if (err) reject("I could not find that file");
      resolve(data);
    });
  });
};

const writeFilePro = (file, data) => {
  return new Promise((resolve, reject) => {
    fs.writeFile(file, data, (err) => {
      if (err) reject("Could not write file");
      resolve("success");
    });
  });
};

// readFilePro(`${__dirname}/dog.txt`)
//   .then((data) => {
//     console.log(`Breed of dog: ${data}`);
//     return superagent.get(`https://dog.ceo/api/breed/${data}/images/random`);
//   })
//   .then((res) => {
//     console.log(res.body.message);
//     return writeFilePro("dog-img.txt", res.body.message);
//   })
//   .then(() => {
//     console.log("Random dog image saved to file");
//   })
//   .catch((err) => {
//     console.log(err);
//   });

// consuming promises with async/await
const getDogPic = async () => {
  try {
    const data = await readFilePro(`${__dirname}/dog.txt`);
    console.log(`Breed of dog: ${data}`);

    const res = await superagent.get(
      `https://dog.ceo/api/breed/${data}/images/random`,
    );

    const res1Promise = superagent.get(
      `https://dog.ceo/api/breed/hound/images/random`,
    );
    const res2Promise = superagent.get(
      `https://dog.ceo/api/breed/labrador/images/random`,
    );
    const res3Promise = superagent.get(
      `https://dog.ceo/api/breed/pug/images/random`,
    );
    const all = await Promise.all([res1Promise, res2Promise, res3Promise]);
    console.log(all.map((el) => el.body.message));

    await writeFilePro(
      "dog-img.txt",
      all.map((el) => el.body.message).join("\n"),
    );
    console.log("Random dog image saved to file");
  } catch (err) {
    console.log(err);
  }
  return "2: Ready to get dog pics!";
};

// getDogPic().then((res) => console.log(res));

(async () => {
  try {
    const x = await getDogPic();
    console.log("1: Will get dog pics!");

    console.log(x);
    console.log("2: Done getting dog pics!");
  } catch (err) {
    console.log(err);
  }
})();
