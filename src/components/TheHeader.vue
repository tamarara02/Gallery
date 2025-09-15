<template>
    <header class="header">
        <img src="../assets/logo.png" class="logo">
        <h1>{{ tr(msg.header) }}</h1>
    </header>
</template>

<style scoped>
.header {
    display: flex;
    align-items: center;
    justify-content: center;
    background: rgb(18, 131, 108);
    color: white;
    width: 100%;
    padding: 10px;
}

.header h1 {
    margin: 0;
    flex-grow: 1;
    text-align: center;
    font-family: "Times New Roman", Times, serif;
}

.logo {
    width: 40px;
    height: 40px;
}
</style>

<script>
export default {
    name: 'TheHeader',
    data() {
        return {
            msg: {
                header: {
                    sr: 'Galerija Umetnina',
                    en: 'Art Gallery'
                }
            }
        }
    }
}
</script>