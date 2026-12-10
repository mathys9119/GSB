import { defineStore } from 'pinia'
import { ref } from 'vue'
import DataSercive from '@/services/DataService'

const dataService = new DataSercive()

export const useGsbStore = defineStore('gsb', () => {
    const utilisateur = ref({})
})