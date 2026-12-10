<script setup>
import { useRoute } from 'vue-router';


const route = useRoute()

const login = route.params.login
const mdp = route.params.mdp
//const { data } = await getLogin()    <p>data : {{ data }}</p>


</script>

<template>
    <h1>Accueil</h1>

    <p>login : {{ login }}</p>
    <p>mdp : {{ mdp }}</p>

</template>

<style scoped></style>

/**const loginVisiteur = async (login, mdp) => {
    try{
        const data = await store.loginVisiteur(login, mdp);
        return data
    } catch (error) {
        console.error("Erreur de connexion", error)
        throw error
    }
}*/

    //function getLeVisiteur($login, $mdp){
    //    $req = "select "
    //}