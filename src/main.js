import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import 'aos/dist/aos.css'
import AOS from 'aos'

AOS.init({
    duration: 1000,
    once: false,
    mirror: true
})


createApp(App).mount('#app')
