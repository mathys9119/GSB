import { defineStore } from 'pinia'
import { ref } from 'vue'
import DataSercive from '@/services/DataService'

const dataService = new DataSercive()

export const useGsbStore = defineStore('gsb', () => {
    const utilisateur = ref({})

    const loginVisiteur = async (login, mdp) => {
        const data = await dataService.getVisiteur(login, mdp)
        utilisateur.value = data
        return data
    }

    return {
        utilisateur,
        loginVisiteur
    }
})