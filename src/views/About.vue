<template>
    <div class="about">
        <h2> {{ tr(msg.whoAreWe) }} </h2>
        <hr>
        <div class="content">
            <img src="../assets/gallery.png" alt="" class="image">
            <p class="atext"> {{ tr(msg.welcome) }}<br>
                {{ tr(msg.pt1) }}
                <br><br>
                {{ tr(msg.pt2) }}
                <br>
                {{ tr(msg.pt3) }}
            </p>
        </div>
        <div class="info text-center">
            <table class="table table-bordered">
                <tr>
                    <td>Email:</td>
                    <td>galerijaumetnina@gmail.com</td>
                </tr>
                <tr>
                    <td>{{ tr(msg.address) }}</td>
                    <td>Bulevar kralja Aleksandra 73</td>
                </tr>
                <tr>
                    <td>{{ tr(msg.contact) }}</td>
                    <td>+381 61 234 56 78</td>
                </tr>
            </table>
            <br> <br>
        </div>
        <div class="content">
            <div class="map">
                <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2831.5199134164123!2d20.4761359!3d44.8055056!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x475a7a81f6d4f5ab%3A0x3ed89b5bb505d83!2sElektrotehni%C4%8Dki%20fakultet%20Univerziteta%20u%20Beogradu!5e0!3m2!1sen!2s!4v1622881182437!5m2!1sen!2s"
                    class="h-100 w-100" loading="lazy"></iframe>
            </div>
            <div class="atext">
                <p>{{ tr(msg.where) }}</p>
            </div>
        </div>

    </div>
</template>

<style>
h2 {
    padding-top: 20px;
    font-size: 40px;
}

.atext {
    text-align: left;
    font-size: 20px;
    padding-left: 50px;
}

.info {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
}


.about img {
    width: 500px;
}

.content {
    display: flex;
    align-items: center;
    padding-bottom: 30px;
}

table td {
    font-size: 20px;
    font-style: italic;
    padding: 5px;
}

.map {
    height: 300px;
    width: 70%;
    font-weight: bold;
}

.map iframe {
    border: 0;
}
</style>

<script>
export default {
    name: 'About',
    data() {
        return {
            msg: {
                whoAreWe: {
                    sr: 'Ko smo mi?',
                    en: 'Who are we?'
                },
                welcome: {
                    sr: 'Dobrodošli na sajt naše galerije.',
                    en: 'Welcome to our gallery\'s website.'
                },
                pt1: {
                    sr: 'Ističemo se velikom ponudom različitih kolekcija umetničkih dela i neverovatnim onlajn iskustvom koje možete iskusiti pregledajući sajt.',
                    en: 'We stand out with a wide range of diverse art collections and an incredible online experience that you can enjoy by browsing our website.'
                },
                pt2: {
                    sr: 'Izuzetno poštujemo umetnike i sponzore sa kojima već dugo sarađujemo.',
                    en: 'We deeply respect the artists and sponsors with whom we have long been collaborating.'
                },
                pt3: {
                    sr: 'Ukoliko želite da nam se priključite, pošaljite nam ponudu na navedenu mejl adresu.',
                    en: 'If you wish to join us, please send your proposal to the provided email address.'
                },
                address: {
                    sr: 'Adresa:',
                    en: 'Address:'
                },
                contact: {
                    sr: 'Kontakt:',
                    en: 'Contact:'
                },
                where: {
                    sr: 'Gde se nalazimo?',
                    en: 'Where are we?'
                }
            }
        }
    }
}
</script>