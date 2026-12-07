const axios = require('axios');
const outlerService = axios.create(
    {
        baseURL:process.env.OUTLET_SERVICE_URL,
        timeout:5000
    }
);
const getOutletById = async(id)=>{
    try {
        const response = await outlerService.get(
            `/outlet/get/${id}`
        )
        return response.data.outlet
    } catch (error) {
        if(error.response?.status === 400 || error.response?.status === 404){
            return null;
        }
        throw error;
    }
}
const getMenuItemById = async(id) => { 
    try {
<<<<<<< HEAD
        const response = await menuService.get(
=======
        const response = await outlerService.get(
>>>>>>> 330e5fb970e9ccd36e814d66034e9e03b2467d1d
            `/menu-item/get/${id}`
        )
        return response.data.menuItem;
    } catch (error) {
        if(error.response?.status === 404){
            return null;
        }
        throw error;
    }
}
module.exports = {
    getOutletById,
    getMenuItemById
};