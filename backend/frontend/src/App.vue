<script setup>
import HelloWorld from './components/HelloWorld.vue'
</script>

<template>
  <HelloWorld />
</template>

<template>
  <div>
    <input v-model="email" placeholder="Email" />
    <input v-model="password" type="password" placeholder="Senha" />
    <button @click="login">Entrar</button>
  </div>
</template>

<script>
import api from "../services/api";

export default {
  data() {
    return { email: "", password: "" };
  },
  methods: {
    async login() {
      const res = await api.post("/auth/login", {
        email: this.email,
        password: this.password
      });

      localStorage.setItem("token", res.data.token);
      alert("Logado!");
    }
  }
};
</script>

<template>
  <div>
    <input v-model="date" type="date" />
    <input v-model="time" placeholder="Hora" />
    <input v-model="cep" placeholder="CEP" />
    <button @click="create">Agendar</button>
  </div>
</template>

<script>
import api from "../services/api";

export default {
  data() {
    return {
      date: "",
      time: "",
      cep: ""
    };
  },
  methods: {
    async create() {
      await api.post("/appointments", {
        date: this.date,
        time: this.time,
        cep: this.cep
      }, {
        headers: {
          Authorization: localStorage.getItem("token")
        }
      });

      alert("Agendado!");
    }
  }
};
</script>
