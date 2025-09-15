<template>
    <div v-if="isSignedIn()">
        <MyAccount></MyAccount>

    </div>
    <div v-else>
        <SignIn></SignIn>
    </div>
</template>

<style></style>

<script>
import SignIn from '@/views/SignIn.vue'
import MyAccount from '@/views/MyAccount.vue'
import { mapGetters } from 'vuex';
export default {
    name: 'MyAccountOrSignIn',
    components: {
        SignIn,
        MyAccount
    },
    methods: {
        ...mapGetters(['isSignedIn'])
    }
}
</script>