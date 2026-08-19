export default defineNuxtConfig({
    modules: ['@nuxtjs/tailwindcss'],
    app: {
        head: {
            title: 'Mostafa Ehab | Backend Engineer',
            htmlAttrs: { lang: 'en' },
            meta: [
                { name: 'description', content: 'Portfolio of Mostafa Ehab, Software Engineer & Backend Specialist.' }
            ]
        }
    },
    compatibilityDate: '2024-04-03'
})