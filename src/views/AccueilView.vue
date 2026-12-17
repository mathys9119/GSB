<script setup>
import { useRoute } from 'vue-router';


const route = useRoute()

const login = route.params.login
const mdp = route.params.mdp
//const data = await dataService.getVisiteur(login, mdp);
//utilisateur.value = data;
//const { data } = await getLogin()    <p>data : {{ data }}</p>


</script>

<template>
    <h1>Accueil</h1>

    <p>login : {{ login }}</p>
    <p>mdp : {{ mdp }}</p>

</template>

<style scoped></style>

/**
const route = useRoute()
const gsbStore = useGsbStore()

const login = computed(() => route.params.login || gsbStore.utilisateur?.login || '')
const utilisateur = computed(() => gsbStore.utilisateur)
*/

    //function getLeVisiteur($login, $mdp){
    //    $req = "select "
    //}