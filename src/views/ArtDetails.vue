<template>
    <div class="art-details">
        <div class="info">
            <table class="table table-bordered">
                <tr>
                    <td colspan="3" class="artname">{{ tr(art.name) }}</td>
                </tr>
                <tr>
                    <td rowspan="3"><img :src="'/images/' + art.photo" alt="Artwork"></td>
                    <td>
                        <h4>{{ tr(msg.creationY) }}</h4>
                    </td>
                    <td class="pinfo">{{ art.age }}</td>
                </tr>
                <tr>
                    <td>
                        <h4>{{ tr(msg.estValue) }}</h4>
                    </td>
                    <td class="pinfo">{{ art.value }}</td>
                </tr>
                <tr>
                    <td>
                        <h4>{{ tr(msg.aName) }}</h4>
                    </td>
                    <td class="pinfo"> <router-link class="link" :to="/umetnici/ + art.artist.id">{{ art.artist.name
                    }}</router-link>
                    </td>
                </tr>
            </table>
        </div>
        <input type="text" v-model="amount" pattern="[0-9]+">
        <button class="btn btn-primary ofbtn" @click="addOffer" :disabled="!isSignedIn || amount == 0">{{ tr(msg.addOffer)
        }}</button>

        <h3>{{ tr(msg.offers) }}:</h3>
        <table class="table">
            <thead>
                <tr>
                    <th scope="col">#</th>
                    <th scope="col">{{ tr(msg.name) }}</th>
                    <th scope="col">{{ tr(msg.offer) }}</th>
                </tr>
            </thead>
            <tbody>
                <tr v-for="(offer, index) in offers" :key="index">
                    <th scope="row"> {{ index + 1 }} </th>
                    <td> {{ offer.account.fullname }}</td>
                    <td> {{ offer.amount }} </td>
                </tr>
            </tbody>
        </table>
    </div>
</template>

<style scoped>
img {
    width: 250px;
}

.artname {
    font-size: 25px;
    padding: 2px;
}

.pinfo {
    font-size: 20px;
    font-style: italic;
}

tr,
h4,
a.link {
    background-color: rgb(183, 224, 194);
    text-decoration: none;
}

a.link:hover {
    color: white
}

.ofbtn {
    margin: 10px;
}
</style>
<script>

import { mapGetters } from 'vuex';

export default {
    computed: {
        ...mapGetters(['account', 'isSignedIn']),
        art() {
            return this.$store.state.artworks.find(a => a.id == this.id);
        },
        offers() {
            return this.$store.state.offers.filter(o => o.art.id == this.art.id);
        }
    },
    data() {
        return {
            amount: 0,
            id: Number(this.$route.params.id),
            msg: {
                creationY: {
                    en: 'Year of creation:',
                    sr: 'Godina nastanka:'
                },
                estValue: {
                    en: 'Estimated value:',
                    sr: 'Procenjena vrednost:'
                },
                aName: {
                    en: 'Artist:',
                    sr: 'Umetnik:'
                },
                addOffer: {
                    en: 'Add offer',
                    sr: 'Dodaj ponudu'
                }
                ,
                offers: {
                    en: 'Offers',
                    sr: 'Ponude'
                },
                name: {
                    en: 'Name',
                    sr: 'Ime'
                },
                offer: {
                    en: 'Offer',
                    sr: 'Ponuda'
                },
            }
        }
    },
    methods: {
        addOffer() {
            const offer = {
                account: this.account,
                art: this.art,
                amount: Number(this.amount)
            };
            this.$store.commit('addOffer', offer);
        }
    }
}
</script>