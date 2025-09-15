<template>
    <div class="inputinfo pt-3 m-auto signup">
        <label class="first"> {{ tr(msg.fullname) }}</label>
        <input type="text" v-model="fullname" class="form-control">

        <label> {{ tr(msg.phone) }}</label>
        <input type="tel" v-model="phone" class="form-control">

        <label for="emailInput"> {{ tr(msg.email) }}</label>
        <form class="form-floating">
            <input type="email" id="emailInput" v-model="email" class="form-control"
                :class="{ 'is-invalid': isInvalidEmail() }">
            <label v-if="isInvalidEmail()" for="emailInput"> {{ tr(msg.invalidEmail) }}</label>
        </form>
        <label for="passwordInput"> {{ tr(msg.password) }}</label>
        <form class="form-floating">
            <input type="password" id="passwordInput" v-model="password" class="form-control"
                :class="{ 'is-invalid': isInvalidPassword() }" placeholder="Unesite lozinku">
            <label v-if="isInvalidPassword()" for="passwordInput"> {{ tr(msg.passwordMinLength) }}</label>
        </form>

        <button type="submit" @click="signUp()" class="btn btn-primary w-50 mt-3 mx-auto rounded-pill"> {{ tr(msg.signIn)
        }}</button>
        <br>
        <div>
            {{ tr(msg.alreadyHaveAccount) }}
            <router-link to="/logovanje">
                {{ tr(msg.login) }}
            </router-link>
        </div>
        <div v-show="showAlert" class="alert alert-danger alert-dismissible my-2" role="alert">
            {{ tr(msg.accountExists) }}
            <button type="button" class="btn-close" aria-label="Close" @click="showAlert = false"></button>
        </div>


    </div>
</template>

<style>
.signup {
    background-color: rgb(228, 255, 254);
    padding: 10px;
}
</style>

<script>
export default {
    name: 'SignUp',
    data() {
        return {
            fullname: '',
            phone: '',
            email: '',
            password: '',
            showAlert: false,
            msg: {
                fullname: {
                    en: 'Full name',
                    sr: 'Ime i prezime'
                },
                phone: {
                    en: 'Phone',
                    sr: 'Telefon'
                },
                email: {
                    en: 'Email address',
                    sr: 'Email adresa'
                },
                invalidEmail: {
                    en: 'Invalid email address',
                    sr: 'Email adresa nije validna'
                },
                password: {
                    en: 'Password',
                    sr: 'Lozinka'
                },
                passwordMinLength: {
                    en: 'Password must have at least 8 characters',
                    sr: 'Loznika mora imati minimum 8 karaktera'
                },
                signIn: {
                    en: 'Sign up',
                    sr: 'Registruj se'
                },
                accountExists: {
                    en: 'Account with that email already exists',
                    sr: 'Nalog sa tom email adresom već postoji'
                },
                alreadyHaveAccount: {
                    en: 'Already have an account?',
                    sr: 'Imaš nalog?'
                },
                login: {
                    en: 'Login',
                    sr: 'Uloguj se'
                }
            }
        }
    },
    methods: {
        signUp() {
            const found = this.$store.state.accounts.find((v) => v.email == this.email);
            if (found) {
                this.showAlert = true;
            }
            else {
                const account = {
                    fullname: this.fullname,
                    phone: this.phone,
                    email: this.email,
                    password: this.password
                };
                // this.$store.commit('addAccount', account);
                // this.$store.commit('setCurrentAccount', account);
                this.$store.commit('signUp', account);
                this.$router.push('/moj-nalog');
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