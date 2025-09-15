<template>
    <div class="inputinfo pt-3 m-auto signin">
        <label for="emailInput" class="first"> {{ tr(msg.email) }}</label>
        <input type="email" v-model="email" class="form-control">
        <label for="passwordInput"> {{ tr(msg.password) }}</label>
        <input type="password" v-model="password" class="form-control">
        <button @click="login()" type="submit" class="mt-4 btn btn-primary rounded-pill w-50 mx-auto"> {{ tr(msg.login)
        }}</button>
        <br>
        <div>
            {{ tr(msg.dontHaveAnAccount) }}
            <router-link to="/registracija">
                {{ tr(msg.signUp) }}
            </router-link>
        </div>
        <div v-show="showAlert" class="alert alert-danger alert-dismissible my-2" role="alert">
            {{ tr(msg.accountNotFound) }}
            <button type="button" class="btn-close" aria-label="Close" @click="showAlert = false"></button>
        </div>

    </div>
</template>

<style>
.inputinfo {
    display: flex;
    flex-direction: column;
    height: 100vh;
    width: 40%;
}

.signin {
    background-color: rgb(228, 255, 254);
    padding: 10px;
}

.first {
    padding-top: 20px;
}
</style>

<script>
export default {
    name: 'SignIn',
    data() {
        return {
            showAlert: false,
            email: '',
            password: '',
            msg: {
                email: {
                    en: 'Email address',
                    sr: 'Email adresa'
                },
                password: {
                    en: 'Password',
                    sr: 'Lozinka'
                },
                accountNotFound: {
                    en: 'Account not found',
                    sr: 'Nalog nije pronađen'
                },
                dontHaveAnAccount: {
                    en: "Don't have an accout?",
                    sr: 'Nemaš nalog?'
                },
                signUp: {
                    en: 'Sign up',
                    sr: 'Registruj se'
                },
                invalidEmail: {
                    en: 'Invalid email',
                    sr: 'Email nije validan'
                },
                login: {
                    en: 'Login',
                    sr: 'Uloguj se'
                }
            }
        }
    },
    methods: {
        login() {
            const account = this.$store.state.accounts.find((v) => v.email == this.email && v.password == this.password);
            if (account) {
                this.$store.commit('setCurrentAccount', account);
                this.$router.push('/moj-nalog');
            }
            else {
                this.showAlert = true;
            }
        },
        isInvalidEmail() {
            const re = /^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/;
            return this.email != '' && !re.test(this.email);
        },
        isInvalidPassword() {
            return this.password != '' && this.password.length < 8;
        }
    }
}
</script>