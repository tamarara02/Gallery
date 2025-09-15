<template>
    <footer class="footer">
        <h5>{{ tr(msg.footer) }}</h5>
    </footer>
</template>

<style scoped>
.footer {
    left: 0;
    bottom: 0%;
    width: 100%;
    background-color: rgb(170, 170, 170);
    height: 30px;
    font-family: "Times New Roman", Times, serif;
    text-align: center;
}
</style>

<script>
export default {
    name: 'TheFooter',
    data() {
        return {
            msg: {
                footer: {
                    sr: 'Copyright 2023, Ivan Čančar, Tamara Radojčić, Odsek za softversko inženjerstvo Elektrotehničkog fakulteta Univerziteta u Beogradu',
                    en: 'Copyright 2023, Ivan Čančar, Tamara Radojčić, Department of Software Engineering, Faculty of Electrical Engineering, University of Belgrade'
                }
            }
        }
    }
}
</script>