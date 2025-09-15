<template>
    <div class="container-fluid">
        <div class="row">
            <Artist v-for="artist in $store.state.artists" :key="artist.name" :artist="artist"></Artist>
        </div>
    </div>
</template>

<style></style>

<script>
import Artist from '@/components/Artist.vue'
export default {
    name: 'Artists',
    data() {
        return {
            messages: {
                title: {
                    sr: 'Umetnici',
                    en: 'Artists',
                }
            },
        }
    },
    components: {
        Artist
    }
}
</script>