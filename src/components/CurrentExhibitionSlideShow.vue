<template>
    <div id="carouselExampleCaptions" class="carousel slide" data-bs-ride="false">
        <div class="carousel-indicators">
            <button type="button" data-bs-target="#carouselExampleCaptions" :data-bs-slide-to="0" class="active"></button>
            <button v-for="(_, index) in artworks" :key="index" type="button" data-bs-target="#carouselExampleCaptions"
                :data-bs-slide-to="index + 1"></button>
        </div>
        <div class="carousel-inner">
            <div class="carousel-item active">
                <img :src="/images/ + artist.photo" class="d-block w-100">
                <div class="carousel-caption d-none d-md-block">
                    <h5> {{ artist.name }}</h5>
                </div>
            </div>
            <div v-for="(artwork, index) in artworks" :key="index" class="carousel-item">
                <img :src="/images/ + artwork.photo" class="d-block w-100" alt="...">
                <div class="carousel-caption d-none d-md-block">
                    <h5> {{ tr(artwork.name) }}</h5>
                </div>
            </div>
        </div>
        <button class="carousel-control-prev" type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide="prev">
            <span class="carousel-control-prev-icon" aria-hidden="true"></span>
            <span class="visually-hidden">Previous</span>
        </button>
        <button class="carousel-control-next" type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide="next">
            <span class="carousel-control-next-icon" aria-hidden="true"></span>
            <span class="visually-hidden">Next</span>
        </button>
    </div>
</template>

<style scoped>
img {
    margin: auto;
    max-width: 500px;
    max-height: max-content;
}

.carousel-control-prev-icon {
    background-image: url("data:image/svg+xml;charset=utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='%2312836C' viewBox='0 0 8 8'%3E%3Cpath d='M5.25 0l-4 4 4 4 1.5-1.5-2.5-2.5 2.5-2.5-1.5-1.5z'/%3E%3C/svg%3E") !important;
}

.carousel-control-next-icon {
    background-image: url("data:image/svg+xml;charset=utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='%2312836C' viewBox='0 0 8 8'%3E%3Cpath d='M2.75 0l-1.5 1.5 2.5 2.5-2.5 2.5 1.5 1.5 4-4-4-4z'/%3E%3C/svg%3E") !important;
}
</style>

<script>
export default {
    name: 'CurrentExhibitionSlideShow',
    props: ['artist'],
    computed: {
        artworks() {
            return this.$store.state.artworks.filter(a => a.artist == this.artist);
        }
    }
}
</script>