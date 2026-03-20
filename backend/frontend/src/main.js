import { createApp } from 'vue'
import './style.css'
import App from './App.vue'

createApp(App).mount('#app')

import axios from "axios";

export default axios.create({
  baseURL: "http://localhost:3000"
});

