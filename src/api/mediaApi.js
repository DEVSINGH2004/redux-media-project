import axios from 'axios'

const UNSPLASH_KEY = import.meta.env.VITE_UNSPLASH_KEY
const PEXELS_KEY = import.meta.env.VITE_PEXELS_KEY
const TENOR_KEY = import.meta.env.VITE_TENOR_KEY

export async function  fetchPhotos(query,page,per_page){
    let ans = await axios.get('https://api.unsplash.com/search/photos',{
        params:{query,page,per_page},
        headers:{Authorization:`Client-ID ${UNSPLASH_KEY}`}
    })

    console.log(ans.data.results);
}

export async function  fetchVideos(query,per_page=1){
    let ans = await axios.get('https://api.pexels.com/videos/search',{
        params:{query,per_page},
        headers:{Authorization:`${PEXELS_KEY}`}
    })

    console.log(ans.data.videos);
}


export async function fetchGIF(query,limit=10){
    let ans = await axios.get('https://tenor.googleapis.com/v2/search',{
        params:{q:query,key:TENOR_KEY,limit}
    })

    console.log(ans.data.results);
}