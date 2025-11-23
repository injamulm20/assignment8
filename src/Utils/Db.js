const getAppFromLocalStorage = ()=>{
    const appData = localStorage.getItem("appData");
    if(appData){
        return JSON.parse(appData);
    }else{
        return []
    }
}


const saveAppToLocalStorage =(id)=>{
    const existingApps = getAppFromLocalStorage();
    if(!existingApps.includes(id)){
        existingApps.push(id);
        localStorage.setItem("appData", JSON.stringify(existingApps));
    }
}

const removeAppFromLocalStorage = (id) => {
    const existingApps = getAppFromLocalStorage();

    const updatedApps = existingApps.filter(appId => appId !== id);

    localStorage.setItem("appData", JSON.stringify(updatedApps));
};


export { getAppFromLocalStorage, removeAppFromLocalStorage, saveAppToLocalStorage };

