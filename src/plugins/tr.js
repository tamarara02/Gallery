export default {
    install(app, store) {
        app.config.globalProperties.tr = (msg) => {
            return msg[store.state.lang];
        };
    }
};
