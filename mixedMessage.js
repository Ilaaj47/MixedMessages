// end result will log to the console a message that is different everytime. Use switch statements and Math.random()
const subjects = [
  "The cat",
  "A teacher",
  "My friend",
  "The company",
  "The children"
];

const verbs = [
  "eats",
  "writes",
  "plays",
  "builds",
  "sees"
];

const objects = [
  "a sandwich",
  "a letter",
  "in the park",
  "a house",
  "the movie"
];

const complements = [
  "every day.",
  "happily.",
  "with enthusiasm.",
  "quickly.",
  "last night."
];



const generateMessage = () => {
    const chosenSubject = subjects[Math.floor(Math.random() * subjects.length)];
    const chosenVerb = verbs[Math.floor(Math.random() * verbs.length)];
    const chosenObject = objects[Math.floor(Math.random() * objects.length)];
    const chosenComplement = complements[Math.floor(Math.random() * complements.length)];

    return `${chosenSubject} ${chosenVerb} ${chosenObject} ${chosenComplement}`;
}

console.log(generateMessage());