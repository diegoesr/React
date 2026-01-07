import type { GiphyRandomResponse } from "../data/giphy.response";


const API_KEY = '9bNAhHExOzs8nornCc8LnJz4QP5zoEws';




const createImageInsideDOM=(url:string) =>{
  const imgElement = document.createElement('img');
    imgElement.src=url;
    document.body.append(imgElement);   
}

const getRandomGifUrl = async()=>{
    const response = await fetch(
    `https://api.giphy.com/v1/gifs/random?api_key=${API_KEY}`
);
    const {data}: GiphyRandomResponse = await response.json();
    return data.images.original.url;
}

getRandomGifUrl().then((url) => createImageInsideDOM(url));



// myRequest
//    .then((response) => response.json())
//    .then(({data}: GiphyRandomResponse) => {
//         const imageUrl = data.images.original.url;
//         createImageInsideDOM(imageUrl);
    
//    })
//    .catch(err=>{
//     console.error(err);

// })
