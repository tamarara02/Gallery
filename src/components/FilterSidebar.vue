<template>
    <div class="filter-sidebar form-check">
        <div v-for="group in groups" :key="group">
            <label class="form-check-label" :for="'checkbox-' + group">{{ groupLabel(group) }} </label>
            <input class="form-check-input" type="checkbox" :id="'checkbox-' + group"
                :checked="selectedGroups.includes(group)" @input="toggleGroup(group)">
        </div>
        <div class="sort">
            <label for="sortType">{{ tr(msg.sortBy) }} &nbsp; </label>
            <select class="form-select sel" v-model="sortType" id="sortType">
                <option value=""></option>
                <option value="name"> {{ tr(msg.name) }}</option>
                <option value="artistName"> {{ tr(msg.artistName) }}</option>
            </select>
            <br>
            <label for="sortOrder">&nbsp; {{ tr(msg.sort) }} &nbsp;</label>
            <select class="form-select sel" v-model="sortOrder" id="sortOrder">
                <option value="ascending"> {{ tr(msg.asc) }}</option>
                <option value="descending"> {{ tr(msg.desc) }}</option>
            </select>
        </div>
        <button class="btn btn-dark btn-lg sortb" @click="applyFilters">{{ tr(msg.apply) }}</button>
    </div>
</template>

<style scoped>
.filter-sidebar {
    padding-left: 40px;
    padding-top: 10px;
    font-size: 20px;
    font-weight: bold;
}

.sort {
    display: flex;
    flex-direction: row;
}

.sel {
    width: fit-content;
}

.sortb {
    margin: 10px;
}
</style>

<script>


export default {
    name: 'FilterSidebar',
    data() {
        return {
            selectedGroups: this.$route.query.filter ? this.$route.query.filter.split(',') : [],
            groups: [...new Set(this.$store.state.artworks.map(a => a.group))],
            sortType: '',
            sortOrder: 'ascending',
            msg: {
                sortBy: {
                    en: 'Sort by ',
                    sr: 'Sortiraj po '
                },
                name: {
                    en: 'name',
                    sr: 'imenu'
                },
                artistName: {
                    en: 'artist name',
                    sr: 'imenu umetnika'
                },
                asc: {
                    en: 'ascending',
                    sr: 'rastuće'
                },
                desc: {
                    en: 'descending',
                    sr: 'opadajuće'
                },
                apply: {
                    en: 'Apply',
                    sr: 'Primeni'
                },
                sort: {
                    en: 'Sort',
                    sr: 'Sortiraj'
                }
            }
        }
    },
    created() {
        console.log("created\n");
        this.$emit('filter-changed', { selectedGroups: this.selectedGroups });
    },
    methods: {
        toggleGroup(groupName) {
            if (this.selectedGroups.includes(groupName)) {
                this.selectedGroups = this.selectedGroups.filter(g => g != groupName);
            } else {
                this.selectedGroups.push(groupName);
            }
        },
        groupLabel(groupName) {
            if (this.$store.state.lang == 'en') {
                switch (groupName) {
                    case "Slike":
                        return "Paintings";
                    case "Skulpture":
                        return "Sculptures";
                    case "Knjige":
                        return "Books";
                }
            }
            return groupName;
        },
        applyFilters() {
            console.log("emitted\n");
            this.$emit('filter-changed', {
                sortType: this.sortType,
                sortOrder: this.sortOrder,
                selectedGroups: this.selectedGroups
            });
        }
    }
}
</script>