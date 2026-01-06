const characterNames = ['Goku', 'Vegeta', 'Trunks'];

const [, ,p3 ] = characterNames;

console.log({p3})

const returnsArrayFn = () =>{
    return['ABC', 123] as const;
    
};

const [letras, numeros] = returnsArrayFn();

console.log(numeros, letras);

//Tarea
const useState = (value:string) =>{
    return[value,(newValue: string)=>{
        console.log(newValue);
    },
    ] as const; //ese siempre va a hacer el valor de retorno
}

const [name, setName] = useState('Goku');
console.log(name);       // Goku
setName('Vegeta');       // Imprime "Vegeta"