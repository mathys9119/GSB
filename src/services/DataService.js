export default class DataSercive{

    const URL = "172.16.61.111";
    conts URL_MAISON = "localhost";
    async getVisiteur(unLogin, unMdp){
        var params = new URLSearchParams({
            login: unLogin,
            mdp: unMdp
        });
        var response = await fetch('http://' + URL_MAISON + '/restGSB/connexion?' + params);
        var items= await response.json();
        return items;
    }
}

