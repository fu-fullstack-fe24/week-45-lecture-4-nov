let myName : string = 'Jesper';
let myAge : number = 34;
let isTired : boolean = true;

let interests : string[] = ['Fotboll', 'Golf', 'Pokemon'];

const me : Person = {
    name : 'Jesper',
    age : 34,
    isTired : true,
    occupation : "Teacher",
    address : {
        street : 'Anjalagatan',
        number : 5
    },
    interests : [
        'Fotboll',
        'Golf',
        'Pokemon'
    ]
}

const people : Person[] = [
    {
        name : 'Jesper',
        age : 34,
        isTired : true,
        occupation : "Teacher",
        address : {
            street : 'Anjalagatan',
            number : 5
        },
        interests : [
            'Fotboll',
            'Golf',
            'Pokemon'
        ]
    },
    {
        name : 'Mario',
        age : 34,
        isTired : true,
        occupation : "Plumber",
        address : {
            street : 'Anjalagatan',
            number : 5
        },
        interests : [
            'Fotboll',
            'Golf',
            'Pokemon'
        ]
    },
]

interface Person {
    name : string,
    age : number,
    isTired? : boolean,
    occupation : string,
    address : Address,
    interests : string[]
}

interface Address {
    street : string,
    number : number
}

// type Person = {
//     name : string,
//     age : number,
//     isTired? : boolean,
//     occupation : string
//}

console.log(people);
