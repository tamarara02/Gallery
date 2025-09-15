<template>
    <div class="card col-sm-4">
        <a :href="/umetnici/ + artist.id">
            <img :src="'/images/' + artist.photo" class="card-img-top img-fluid" alt="">
        </a>
        <div class="card-body">
            <h5 class="card-title text-center">{{ artist.name }}</h5>
            <h6 class="card-subtitle text-center">{{ artist.year }}</h6>
            <p class="card-text text-justify">{{ tr(artist.desc) }}</p>
        </div>
    </div>
</template>

<style scoped>
.card-img-top {
    width: 100%;
    height: 40vw;
    object-fit: cover;
}

a {
    text-decoration: none;
}
</style>
<script>

export default {
    name: 'Artist',
    props: ['artist'],
}
</script>