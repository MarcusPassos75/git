<template>
  <div>
    <h2>Painel Administrativo</h2>

    <input type="date" v-model="date" />
    <button @click="load">Buscar</button>

    <ul>
      <li v-for="a in appointments" :key="a._id">
        {{ a.date }} - {{ a.time }} - {{ a.address }} - {{ a.weather }}
      </li>
    </ul>
  </div>
</template>

<script>
import api from "../services/api";

export default {
  data() {
    return {
      date: "",
      appointments: []
    };
  },
  methods: {
    async load() {
      const res = await api.get("/appointments?date=" + this.date, {
        headers: {
          Authorization: localStorage.getItem("token")
        }
      });

      this.appointments = res.data;
    }
  }
};
</script>

