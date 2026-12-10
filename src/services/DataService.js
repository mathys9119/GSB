export default class DataSercive{
    async getVisiteur(unLogin, unMdp){
        var params = new URLSearchParams({
            login: unLogin,
            mdp: unMdp
        });
        var response = await fetch('http://172.16.61.111/restGSB/connexion?'+params);
        var items= await response.json();
        return items;
    }
}

