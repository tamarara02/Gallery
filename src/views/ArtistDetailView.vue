<template>
    <div class="info">
        <table class="table table-bordered">
            <tr>
                <td rowspan="3"><img :src="'/images/' + artist.photo"></td>
                <td class="wide">
                    <h4>{{ tr(msg.name) }}</h4>
                </td>
                <td class="pinfo">{{ artist.name }}</td>
            </tr>
            <tr>
                <td class="wide">
                    <h4>{{ tr(msg.lifes) }}</h4>
                </td>
                <td class="pinfo">{{ artist.year }}</td>
            </tr>
            <tr>
                <td class="wide">
                    <h4>{{ tr(msg.sdesc) }}</h4>
                </td>
                <td class="pinfo"> {{ tr(artist.desc) }} </td>
            </tr>
        </table>
        <button @click="showWorks" class="btn btn-secondary swbtn">{{ tr(msg.work) }}</button>
    </div>
    <div class="comments">
        <h3>{{ tr(msg.addcom) }}:</h3>
        <textarea v-model="text" maxlength="255"></textarea>
        <button class="btn btn-primary combtn" target="_blank" @click="addComment" :disabled="!isSignedIn">{{ tr(msg.add)
        }}</button>
        <h3>{{ tr(msg.comm) }}:</h3>
        <div class="comarea" v-for="comment in comments" :key="comment">
            <div class="card mb-4">
                <div class="card-body">
                    <p class="txt">{{ comment.text }}</p>
                    <p class="small mb-0 ms-2 name text-end">{{ comment.account.fullname }}</p>
                </div>
            </div>
        </div>
    </div>
</template>

<style scoped>
img {
    width: 250px;
}

.pinfo {
    font-size: 20px;
    font-style: italic;
}

td.wide {
    width: 250px;
}

.info,
tr,
h4 {
    background-color: rgb(182, 222, 215);
}

.swbtn {
    margin: 10px;
}

.comments {
    padding-top: 40px;
}

.comments textarea {
    width: 50%;
    height: 70px;
}

.combtn {
    margin: 20px;
}

.txt {
    font-size: 17px;
}

.name {
    font-size: 15px;
}
</style>

<script>
import { mapGetters } from 'vuex';
import { jsPDF } from "jspdf";

export default {
    computed: {
        comments() {
            return this.$store.state.comments.filter(c => c.artist.id == this.artist.id);
        },
        artist() {
            return this.$store.state.artists.find(a => a.id == this.id);
        },
        works() {
            return this.$store.state.artworks.filter(a => a.artist.id == this.artist.id);
        },
        ...mapGetters(['isSignedIn'])
    },
    data() {
        return {
            text: '',
            id: Number(this.$route.params.id),
            msg: {
                name: {
                    sr: 'Ime i prezime',
                    en: 'Full name'
                },
                lifes: {
                    sr: 'Životni vek',
                    en: 'Life span'
                },
                sdesc: {
                    sr: 'Kratak opis',
                    en: 'Short description'
                },
                work: {
                    sr: 'Prikaži dela',
                    en: 'Short description'
                },
                addcom: {
                    sr: 'Dodaj komentar',
                    en: 'Add comment'
                },
                add: {
                    sr: 'Dodaj',
                    en: 'Add'
                },
                comm: {
                    sr: 'Komentari',
                    en: 'Comments'
                }
            }
        }
    },
    methods: {
        addComment() {
            const comment = {
                account: this.$store.state.currentAccount,
                artist: this.artist,
                text: this.text
            }
            this.$store.commit('addComment', comment);
        },
        showWorks() {
            const doc = new jsPDF();
            const workNames = this.works.map(w => this.tr(w.name));
            const workNamesNumbered = workNames.map((w, i) => (i + 1) + ". " + w);
            const text = workNamesNumbered.join('\n');
            doc.text(text, 20, 20);
            doc.save(`${this.artist.name}.pdf`);
        }
    }
}
</script>
