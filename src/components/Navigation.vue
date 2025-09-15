<template>
    <nav class="navbar navbar-expand-lg navbar-light bg-light">
        <ul class="navbar-nav mx-auto">
            <li class="nav-item">
                <router-link class="nav-link" to="/"> {{ tr(msg.home) }} </router-link>
            </li>
            <li class="nav-item">

            </li>
            <li class="nav-item">
                <div class="dropdown">
                    <router-link to="/umetnine" class="btn dropdown-toggle nav-link" type="button"
                        data-bs-toggle="dropdown">
                        {{ tr(msg.artworks) }}
                    </router-link>
                    <ul class="dropdown-menu">
                        <li><a class="dropdown-item" href="/umetnine?filter=Slike,Skulpture,Knjige">{{ tr(msg.all) }}</a>
                        </li>
                        <li><a class="dropdown-item" href="/umetnine?filter=Slike">{{ tr(msg.paintings) }}</a></li>
                        <li><a class="dropdown-item" href="/umetnine?filter=Skulpture">{{ tr(msg.sculptures) }}</a></li>
                        <li><a class="dropdown-item" href="/umetnine?filter=Knjige">{{ tr(msg.books) }}</a></li>

                    </ul>
                </div>
            </li>
            <li class="nav-item">
                <router-link class="nav-link" to="/umetnici"> {{ tr(msg.artists) }}</router-link>
            </li>
            <li class="nav-item">
                <router-link class="nav-link" to="/o-nama"> {{ tr(msg.about) }} </router-link>
            </li>
            <li class="nav-item">
                <div class="dropdown">
                    <a class="btn dropdown-toggle" type="button" data-bs-toggle="dropdown">
                        <img v-if="this.$store.state.lang === 'sr'" src="../assets/flag-sr.png">
                        <img v-else src="../assets/flag-en.png">
                    </a>
                    <ul class="dropdown-menu">
                        <li>
                            <a class="dropdown-item" href="#" @click="changeLang('sr')">
                                <img src="../assets/flag-sr.png">
                            </a>
                        </li>
                        <li>
                            <a class="dropdown-item" href="#" @click="changeLang('en')">
                                <img src="../assets/flag-en.png">
                            </a>
                        </li>
                    </ul>

                </div>
            </li>
            <li class="nav-item">
                <router-link class="nav-link" to="/logovanje"> {{ tr(msg.account) }}</router-link>
            </li>
        </ul>
    </nav>
</template>

<style scoped>
.dropdown-menu {
    min-width: 1rem;
}

.router-link-exact-active {
    color: rgb(18, 131, 108);
    font-weight: bold;
}

.router-link-active {
    color: rgb(18, 131, 108);
    font-weight: bold;
}
</style>
<script>
export default {
    name: 'Navigation',
    data() {
        return {
            msg: {
                home: {
                    sr: 'Početna',
                    en: 'Home'
                },
                artworks: {
                    sr: 'Umetnine',
                    en: 'Artworks'
                },
                artists: {
                    sr: 'Umetnici',
                    en: 'Artists'
                },
                about: {
                    sr: 'O nama',
                    en: 'About'
                },
                account: {
                    sr: 'Moj nalog',
                    en: 'Account'
                },
                all: {
                    sr: 'Sve',
                    en: 'All'
                },
                paintings: {
                    sr: 'Slike',
                    en: 'Paintings'
                },
                sculptures: {
                    sr: 'Skulpture',
                    en: 'Sculptures'
                },
                books: {
                    sr: 'Knjige',
                    en: 'Books'
                }
            }
        }
    },
    methods: {
        changeLang(newLang) {
            this.$store.commit('setLang', newLang);
        },
    }
}
//funkcije za path za umetnine!!!
</script>