import { createApp } from 'vue'
import { createVfm } from 'vue-final-modal'
import App from './App.vue'
import router from './router'
import tr from '@/plugins/tr'
import store from './store/index'

const vfm = createVfm();
const app = createApp(App);
app
    .use(router)
    .use(vfm)
    .use(store)
    .use(tr, store)
    .mount('#app');
