const person = {
    name: 'Tony',
    age: 25,
    key: 'Sopranp',
}

const { name:ironmanName, age, key} = person;

// const name = person.name;
// const age = person.age;
// const key = person.key;

console.log({ironmanName, age, key});

interface Hero{
    name: string;
    age: number;
    key: string;
    rank?: string;
}

const useContext = ({key, name, age, rank='sin rango'}: Hero) =>{

    return{
        keyname: key,
        user:{
            name,
            age,
        },
        rank: rank,



    };
};

const {
    rank, 
    keyname, 
    user,
    } = useContext(person);
const{name} = user;
console.log(rank, keyname, name);



