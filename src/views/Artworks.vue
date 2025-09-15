<template>
    <div class="artworks">
        <FilterSidebar @filter-changed="filterChanged"></FilterSidebar>
        <div class="container-fluid">
            <div class="row row-cols-sm-1 ">
                <Art v-for="art in artworksToDisplay" :key="art.name" :art="art"></Art>
            </div>
        </div>
    </div>
</template>

<style scoped>
.artworks {
    background-color: rgb(113, 164, 130);
    padding-bottom: 40px;
}
</style>

<script>
import Art from '@/components/Art.vue';
import FilterSidebar from '@/components/FilterSidebar.vue';

export default {
    name: 'Artworks',
    data() {
        return {
            selectedGroups: [],
            sortType: '',
            sortOrder: 'ascending',
        }
    },
    computed: {
        artworksToDisplay() {
            const selectedArtworks = this.$store.state.artworks.filter(a => this.selectedGroups.includes(a.group));
            const selectedArtworksSorted = selectedArtworks.sort((a, b) => {
                let left, right;
                if (this.sortType == 'name') {
                    left = this.tr(a.name);
                    right = this.tr(b.name);
                } else if (this.sortType == 'artistName') {
                    left = a.artist.name;
                    right = b.artist.name;
                } else {
                    left = right = 'a';
                }
                if (this.sortOrder == 'ascending') {
                    return left.localeCompare(right);
                } else {
                    return right.localeCompare(left);
                }
            }
            );
            return selectedArtworksSorted;
        }
    },
    components: {
        Art,
        FilterSidebar
    },
    methods: {
        filterChanged(newFilter) {
            this.selectedGroups = JSON.parse(JSON.stringify(newFilter.selectedGroups));
            this.sortType = newFilter.sortType;
            this.sortOrder = newFilter.sortOrder;
            console.log(newFilter);
        }
    }
}
</script>