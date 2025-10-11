
const SIMPSONS_API_URL = 'https://thesimpsonsapi.com/api';

export const CARACTERS_ENDPOINT = `${SIMPSONS_API_URL}/characters`;
export const CHARACTER_ENDPOINT = `${SIMPSONS_API_URL}/characters?page=`;
export const CHARACTER_ENDPOINT_BY_ID = `${SIMPSONS_API_URL}/characters/`;

export const EPISODES_ENDPOINT = `${SIMPSONS_API_URL}/episodes`;
export const EPISODE_ENDPOINT = `${SIMPSONS_API_URL}/episodes?page=`;
export const EPISODE_ENDPOINT_BY_ID = `${SIMPSONS_API_URL}/episodes/`;

export const LOCATIONS_ENDPOINT = `${SIMPSONS_API_URL}/locations`;
export const LOCATION_ENDPOINT = `${SIMPSONS_API_URL}/locations?page=`;
export const LOCATION_ENDPOINT_BY_ID = `${SIMPSONS_API_URL}/locations/`;

const IMAGES_ENDPOINT = `https://cdn.thesimpsonsapi.com/`; // https://cdn.thesimpsonsapi.com/{size}{image_path}
//https://cdn.thesimpsonsapi.com/500/character/1.webp
//https://cdn.thesimpsonsapi.com/200/episode/1.webp
//https://cdn.thesimpsonsapi.com/1280/location/1.webp
const IMAGE_SIZEs= '500/'; // '200/' '1280/'


export const IMAGE = ({image_path})=> {
    return(  `${IMAGES_ENDPOINT}${IMAGE_SIZEs}${image_path}`);
};
