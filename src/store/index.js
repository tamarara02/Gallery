import { createStore } from 'vuex'
import accounts from '../db/accounts'
import artworks from '../db/artworks'
import artists from '../db/artists'
import comments from '../db/comments'
import offers from '../db/offers'

function getUniqueId(db) {
    let id = 0;
    for (let i = 0; i < db.length; i++) {
        if (db[i].id > id) {
            id = db[i].id;
        }
    }
    return id + 1;
}

export default createStore({
    state: {
        accounts: JSON.parse(localStorage.getItem('accounts')) ?? accounts,
        artworks,
        artists,
        comments: JSON.parse(localStorage.getItem('comments')) ?? comments,
        offers: JSON.parse(localStorage.getItem('offers')) ?? offers,
        currentAccount: JSON.parse(localStorage.getItem('currentAccount')) ?? null,
        lang: 'sr',
    },
    mutations: {
        removeAccount(state, account) {
            state.accounts = state.accounts.filter(a => a.id != account.id);
            localStorage.setItem('accounts', JSON.stringify(state.accounts));
        },
        addComment(state, comment) {
            comment.id = getUniqueId(state.comments);
            state.comments.push(comment);
            localStorage.setItem('comments', JSON.stringify(state.comments));
        },
        removeComment(state, comment) {
            state.comments = state.comments.filter(c => c.id != comment.id);
            localStorage.setItem('comments', JSON.stringify(state.comments));
        },
        addOffer(state, offer) {
            offer.id = getUniqueId(state.offers);
            state.offers.push(offer);
            localStorage.setItem('offers', JSON.stringify(state.offers));
        },
        removeOffer(state, offer) {
            state.offers = state.offers.filter(o => o.id != offer.id);
            localStorage.setItem('offers', JSON.stringify(state.offers));
        },
        setCurrentAccount(state, currentAccount) {
            state.currentAccount = currentAccount;
            localStorage.setItem('currentAccount', JSON.stringify(currentAccount));
        },
        setLang(state, lang) {
            state.lang = lang;
        },
        signIn(state, account) {
            state.currentAccount = account;
            localStorage.setItem('currentAccount', JSON.stringify(account));
        },
        signUp(state, newAccount) {
            newAccount.id = getUniqueId(state.accounts);
            state.accounts.push(newAccount);
            localStorage.setItem('accounts', JSON.stringify(state.accounts));
            state.currentAccount = newAccount;
            localStorage.setItem('currentAccount', JSON.stringify(newAccount));
        },
        signOut(state) {
            state.currentAccount = null;
            localStorage.removeItem('currentAccount');
        }
    },
    getters: {
        isSignedIn(state) {
            return state.currentAccount != null;
        },
        account(state) {
            return state.currentAccount;
        }
    }
});
