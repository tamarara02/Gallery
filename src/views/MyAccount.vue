<template>
    <div class="my-account grad">
        <div class="welcome">
            <h2>{{ tr(msg.welcome) }} {{ account.fullname }}!</h2>
            <button class="btn btn-danger sobtn" @click="signOut"> {{ tr(msg.signOut) }} </button>
        </div>
        <hr>
        <br>
        <!-- Nebitno -->
        <h3>{{ tr(msg.mycom) }}:</h3>
        <table class="table">
            <thead v-show="myComments.length > 0">
                <tr>
                    <th scope="col">#</th>
                    <th scope="col">{{ tr(msg.artist) }}</th>
                    <th scope="col">{{ tr(msg.com) }}</th>
                    <th scope="col">{{ tr(msg.delete) }}</th>
                </tr>
            </thead>
            <tbody>
                <tr v-for="(comment, index) in myComments" :key="index">
                    <th scope="row"> {{ index + 1 }} </th>
                    <td> {{ comment.artist.name }} </td>

                    <td> <textarea class="form-control" readonly v-model="comment.text"></textarea></td>
                    <td class="delbut"> <button class="btn btn-outline-dark" @click="removeComment(comment)">{{
                        tr(msg.delete)
                    }}</button>
                    </td>
                </tr>
            </tbody>
        </table>

        <br>

        <h3>{{ tr(msg.myOffers) }}: </h3>
        <table class="table table-striped">
            <thead v-show="myOffers.length > 0">
                <tr>
                    <th scope="col">#</th>
                    <th scope="col">{{ tr(msg.art) }}</th>
                    <th scope="col">{{ tr(msg.offer) }}</th>
                    <th scope="col">{{ tr(msg.delete) }}</th>
                </tr>
            </thead>
            <tbody>
                <tr v-for="(offer, index) in myOffers" :key="index">
                    <th scope="row"> {{ index + 1 }} </th>
                    <td> <a :href="/umetnine/ + offer.art.id"> {{ tr(offer.art.name) }} </a></td>
                    <td> {{ offer.amount }} </td>
                    <td class="delbut"> <button class="btn btn-outline-dark" @click="removeOffer(offer)">{{ tr(msg.delete)
                    }}</button>
                    </td>
                </tr>
            </tbody>
        </table>
    </div>
</template>

<style scoped>
.grad {
    background-color: rgb(18, 131, 108);
    background-image: linear-gradient(315deg, rgb(18, 131, 108) 5%, #ffffff 90%);
}

.my-account,
th,
td,
tr,
a {
    color: rgb(13, 84, 70);
    font-size: 18px;
}

h6 {
    font-weight: bold;
}

.welcome {
    display: flex;
    justify-content: space-between;
}

.sobtn {
    margin: 10px;
}

.delbut {
    text-align: center;
}
</style>

<script>
import { mapGetters, mapMutations } from 'vuex';
export default {
    name: 'MyAccount',
    data() {
        return {
            msg: {
                welcome: {
                    sr: 'Dobrodošli',
                    en: 'Welcome'
                },
                mycom: {
                    sr: 'Moji komentari',
                    en: 'My comments'
                },
                artist: {
                    sr: 'Umetnik',
                    en: 'Artist'
                },
                com: {
                    sr: 'Komentar',
                    en: 'Comment'
                },
                delete: {
                    sr: 'Obriši',
                    en: 'Delete'
                },
                signOut: {
                    sr: 'Odjavi se',
                    en: 'Sign Out'
                },
                myOffers: {
                    sr: 'Moje ponude',
                    en: 'My offers'
                },
                art: {
                    sr: 'Delo',
                    en: 'Artwork'
                },
                offer: {
                    sr: 'Ponuda',
                    en: 'Offer'
                }
            }
        }
    },
    computed: {
        myComments() {
            const myEmail = this.account.email;
            return this.$store.state.comments.filter(c => c.account.email == myEmail);
        },
        myOffers() {
            return this.$store.state.offers.filter(o => o.account.id == this.account.id);
        },
        ...mapGetters(['account'])
    },
    methods: {
        ...mapMutations(['signOut', 'removeComment', 'removeOffer']),
    }
}
</script>