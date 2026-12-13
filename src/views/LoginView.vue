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

const router = useRouter()
const login = ref('')
const mdp = ref('')
const isVisible = ref(false)
const message = ref('')
const messageclasse = ref('')

const getLogin = async() => {
    isVisible.value = true
    
    if (login.value === "aribiA" && mdp.value === "aaaa") {
        message.value = "Succès"
        messageclasse.value = "success-message"

    } 
    else {
        message.value = "Erreur"
        messageclasse.value = "error-message"
    }

    try{
        const data = await StorageEvent.loginVisiteur(login.value, mdp.value);
        console.log(data);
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
        throw error
    }
}

const loginVisiteur = async (login, mdp) => {
    try{
        const data = await dataService.getVisiteur(login, mdp);
        
        return data
    } catch (error) {
        console.error("Erreur de connexion", error)
        throw error
    }
}


</script>

<style scoped>
</style>


