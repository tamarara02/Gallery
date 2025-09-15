import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import ArtDetails from '../views/ArtDetails.vue'
import Artworks from '../views/Artworks.vue'
import Artists from '../views/Artists.vue'
import SignIn from '../views/SignIn.vue'
import SignUp from '../views/SignUp.vue'
import MyAccountOrSignIn from '../views/MyAccountOrSignIn.vue'
import ArtistDetailView from '@/views/ArtistDetailView.vue'

const routes = [
    {
        path: '/',
        name: 'Home',
        component: Home
    },
    {
        path: '/o-nama',
        name: 'About',
        // route level code-splitting
        // this generates a separate chunk (about.[hash].js) for this route
        // which is lazy-loaded when the route is visited.
        component: () => import(/* webpackChunkName: "about" */ '../views/About.vue')
    },
    {
        path: '/umetnine',
        name: 'Artworks',
        component: Artworks
    },
    {
        path: '/umetnine/:id',
        name: 'ArtDetails',
        component: ArtDetails
    },
    {
        path: '/umetnici',
        name: 'Artists',
        component: Artists
    },
    {
        path: '/umetnici/:id',
        name: 'ArtistDetailView',
        component: ArtistDetailView
    },
    {
        path: '/logovanje',
        name: 'MyAccountOrSignIn',
        component: MyAccountOrSignIn
    },
    {
        path: '/registracija',
        name: 'Register',
        component: SignUp
    },
    {
        path: '/moj-nalog',
        name: 'MojNalog',
        component: MyAccountOrSignIn //nalog
    },
    {
        path: '/sign-in',
        name: 'SignIn',
        component: SignIn
    },
    {
        path: '/register',
        name: 'SignUp',
        component: SignUp
    }
]

const router = createRouter({
    history: createWebHistory(process.env.BASE_URL),
    routes
})

export default router
