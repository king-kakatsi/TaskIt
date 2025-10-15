import Vue3Lottie from "vue3-lottie";
import './assets/main.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'
import { createScrollRevealDirective } from 'vue-scroll-reveal'

const app = createApp(App)

app.use(createPinia())
app.use(router)


const vScrollReveal = createScrollRevealDirective({
  duration: 2000,
  easing: "ease-in-out",
  scale: 0.9,
  opacity: 0.85,
    reset: true
})
app.directive('scroll-reveal', vScrollReveal)


app.use(Vue3Lottie)

app.mount('#app')
