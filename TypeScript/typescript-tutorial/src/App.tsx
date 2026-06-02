// let name: string;
// let number: number | string;
// let isStudent: boolean;
// let hobbies: string[];
// let role: [number, string];

// const printName = (name: string): void => {
//   console.log(name);
// };

// printName('John');

// const idontKnow = (name: unknown): unknown => {
//   return name;
// };

// idontKnow('John2');

// type Person = {
//   name: string;
//   age?: number;
//   isStudent?: boolean;
//   hobbies?: string[];
//   role?: [number, string];
// };

// const person: Person = {
//   name: 'John',
//   age: 30,
//   isStudent: true,
//   hobbies: ['Sports', 'Cooking'],
//   role: [2, 'author'],
// };

// let lotsOfPeople: Person[];

type Person1 = {
  name: string;
  age?: number;
};

type Person2 = Person1 & {
  isStudent: boolean;
  hobbies?: string[];
};

const person1: Person2 = {
  name: 'John',
  age: 30,
  isStudent: true,
  hobbies: ['Sports', 'Cooking'],
};

interface Person {
  name: string;
  age?: number;
}

interface Student extends Person {
  isStudent: boolean;
}

const person2: Student = {
  name: 'John',
  age: 30,
  isStudent: true,
};

function App() {
  return (
    <div className="App">
      <h1>Hello</h1>
    </div>
  );
}

export default App;
