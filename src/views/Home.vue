<template>
    <div class="row arhome">
        <h3>{{ tr(msg.newA) }}:</h3>
        <Artist v-for="artist in threeArtists" :key="artist.name" :artist="artist"></Artist>
    </div>
    <div class="exhome">
        <h3>{{ tr(msg.newArt) }}:</h3>
        <CurrentExhibitionSlideShow :artist="artist" />
    </div>
    <div class="arthome">
        <h3>{{ tr(msg.newO) }}:</h3>
        <Art v-for="art in threeArts" :key="art.name" :art="art"></Art>
    </div>
</template>

<style scoped>
.arhome,
.arthome,
.exhome {
    margin-top: 20px;
    padding: 30px;
    border-radius: 20px;
}

.arhome {
    background-color: rgb(193, 246, 209);
}

.arthome {
    background-color: rgb(255, 255, 177);
}

.exhome {
    background-color: rgb(197, 242, 230);
}
</style>

<script>
import Artist from '@/components/Artist.vue'
import CurrentExhibitionSlideShow from '@/components/CurrentExhibitionSlideShow.vue';
import Art from '@/components/Art.vue';

export default {
    name: 'Home',
    components: {
        Artist,
        Art,
        CurrentExhibitionSlideShow
    },
    data() {
        return {
            msg: {
                newA: {
                    sr: 'Novi umetnici',
                    en: 'New artists'
                },
                newArt: {
                    sr: 'Nova postavka',
                    en: 'Latest exhibition'
                },
                newO: {
                    sr: 'Najnovije ponude',
                    en: 'Newest offers'
                },
            }
        }
    },
    computed: {
        threeArtists() {
            return this.$store.state.artists.slice(-3).reverse();
        },
        threeArts() {
            return this.$store.state.artworks.slice(-3).reverse();
        },
        artist() {
            return this.$store.state.artists.find(a => a.id == 4);
        },
    }
}
</script>
