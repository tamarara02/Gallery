<template>
    <div class="col d-flex justify-content-center">
        <div class="card">
            <a :href="/umetnine/ + art.id">
                <img :src="/images/ + art.photo" class="card-img-top">
            </a>
            <div class="card-body">
                <h4 class="card-title">{{ tr(art.name) }}</h4>
                <p class="card-text"> {{ art.artist.name }}</p>
            </div>
        </div>
    </div>
</template>

<style scoped>
.card-img-top {
    height: 30vw;
    object-fit: contain;

}

.card {
    background: #FFFFFF;
    margin-top: 50px;
    -webkit-transition: all 0.2s ease-in;
    -moz-transition: all 0.2s ease-in;
    -ms-transition: all 0.2s ease-in;
    -o-transition: all 0.2s ease-in;
    transition: all 0.2s ease-in;
    box-shadow: 0px 3px 4px rgba(0, 0, 0, 0.40);
    flex-direction: row;
    width: 60%;

}

.card img {
    width: 100%;
}

.card:hover {
    background: #fff;
    box-shadow: 0px 15px 26px rgba(0, 0, 0, 0.50);
    -webkit-transition: all 0.2s ease-in;
    -moz-transition: all 0.2s ease-in;
    -ms-transition: all 0.2s ease-in;
    -o-transition: all 0.2s ease-in;
    transition: all 0.2s ease-in;
    margin-top: 50px;
}

.card-title {
    padding: 100px;
    text-align: center;
    font-size: 30px;
}

.card-text {
    text-align: right;
    vertical-align: bottom;
    font-size: 14px;
    font-style: italic;
    color: darkolivegreen;
}
</style>

<script>
export default {
    name: 'Art',
    props: ['art'],
}
</script>
