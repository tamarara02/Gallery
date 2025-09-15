<template>
    <div id="nav">
        <TheHeader></TheHeader>
        <Navigation></Navigation>
        <router-view />
        <ModalsContainer></ModalsContainer>
        <TheFooter></TheFooter>
    </div>
</template>

<style>
#nav {
    padding: 30px;
}

#nav a.router-link-exact-active {
    color: #42b983;
}
</style>

<script>
import Navigation from "./components/Navigation.vue";
import TheHeader from "./components/TheHeader.vue";
import TheFooter from "./components/TheFooter.vue";
import { ModalsContainer } from "vue-final-modal";

export default {
    name: "App",
    components: {
        TheFooter,
        TheHeader,
        Navigation,
        ModalsContainer,
    },
    created() {
    },

};
</script>
