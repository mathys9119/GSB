<template>
    <h1>Formulaire</h1>
    <form @submit.prevent="getLogin">
        <input v-model="login" placeholder="Login" />
        <br>
        <br>
        <input v-model="mdp" type="password" placeholder="Mot de passe" />
        <p v-if="isVisible" :class="messageclasse">{{ message }}</p>
        <br><br>
        <button type="submit">Connexion</button>
    </form>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useGsbStore } from '../stores/gsbStore.js'
const gsbStore = useGsbStore()

const router = useRouter()
const login = ref('')
const mdp = ref('')
const isVisible = ref(false)
const message = ref('')
const messageclasse = ref('')

const getLogin = async() => {
    isVisible.value = true
    message.value = ''
    messageclasse.value = ''

    try{
        const data = await gsbStore.loginVisiteur(login.value, mdp.value);
        console.log(data);

        message.value = 'Connexion réussie ! Redirection...'
        messageclasse.value = 'success-message'

        setTimeout(() => {
            router.push({
                name: 'AccueilParams',
                params: { 
                    login: login.value, 
                    mdp: mdp.value 
                }
            })
        }, 1700)
        
        return data
    } catch (error) {
        console.error("Erreur de connexion", error)
        messageclasse.value = "erreur"
        message.value = 'erreur'
        throw error
    }
}

const loginVisiteur = async (login, mdp) => {
    try{
        const data = await dataService.getVisiteur(login, mdp);
        utilisateur.value = data;
        return data
    } catch (error) {
        console.error("Erreur de connexion", error)
        throw error
    }
}


</script>

<style scoped>
</style>


