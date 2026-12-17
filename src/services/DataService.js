export default class DataSercive{
    
    async getVisiteur(unLogin, unMdp){
        var params = new URLSearchParams({
            login: unLogin,
            mdp: unMdp
        });
        const URL = '172.16.61.111'
        const URL_MAISON = 'localhost'
        var response = await fetch('http://' + URL + '/restGSB/connexion?' + params);
        var items= await response.json();
        return items;
    }
}

