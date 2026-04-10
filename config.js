/**
 * ============================================
 * YOURLINK — Your Config
 * Edit this file to make the page yours.
 * ============================================
 *
 * Instructions:
 * 1. Replace every value below with your own info
 * 2. Drop your photo in the assets/ folder
 * 3. Drop your logo in the assets/ folder (transparent PNG works best)
 * 4. Leave any field empty '' to hide that tile/section
 * 5. Deploy (see README.md)
 */

var YOURLINK = {

    // ============================================
    // IDENTITY — your personal tile
    // ============================================
    name: 'Your Name',
    title: 'Founder of Your Brand',
    brandName: 'Your Brand',
    quote: 'Your quote or tagline goes here.',
    photo: 'assets/photo.jpg',                    // drop your photo as assets/photo.jpg

    // ============================================
    // PLATFORM — your main business/project
    // ============================================
    platform: {
        name: 'YOUR BRAND',
        label: 'Business Platform',
        url: '',                                // YOUR WEBSITE URL
        subtitle: 'yourdomain.com',
        logo: 'assets/logo.png',                // drop your logo as assets/logo.png
    },

    // ============================================
    // ACCENT COLOR — changes the whole vibe
    // ============================================
    accent: '#00d4ff',                          // try #a78bfa, #f59e0b, #10b981, #e74c3c

    // ============================================
    // SOCIAL — your profiles
    // Replace urls with your real links
    // Leave url as '' to hide that icon
    // ============================================
    socials: {
        x_personal: {
            handle: '@yourhandle',
            desc: 'Your personal updates',
            url: '#demo',                       // REPLACE: https://x.com/yourhandle
        },
        x_brand: {
            handle: '@YourBrand',
            desc: 'Your brand updates',
            url: '#demo',                       // REPLACE: https://x.com/YourBrand
        },
        instagram: {
            desc: 'Your photos and stories',
            url: '#demo',                       // REPLACE: https://instagram.com/you
        },
        tiktok: {
            desc: 'Your short-form content',
            url: '#demo',                       // REPLACE: https://tiktok.com/@you
        },
        facebook: {
            desc: 'Your community',
            url: '#demo',                       // REPLACE: https://facebook.com/you
        },
        linkedin: {
            desc: 'Your professional network',
            url: '#demo',                       // REPLACE: https://linkedin.com/in/you
        },
        discord: {
            desc: 'Your community server',
            url: '#demo',                       // REPLACE: https://discord.gg/yourserver
        },
    },

    // ============================================
    // SUPPORT — wallet addresses for donations
    // Leave addr as '' to hide that coin
    // ============================================
    wallets: {
        venmo:  { addr: 'https://venmo.com/u/your-venmo' },  // REPLACE with your venmo URL
        btc:    { addr: 'your-btc-address-here' },            // REPLACE with your bitcoin address
        eth:    { addr: 'your-eth-address-here' },            // REPLACE with your ethereum address
        usdt:   { addr: 'your-usdt-address-here' },           // REPLACE with your tether address
        usdc:   { addr: '' },                                  // your usdc address (or leave empty)
        sol:    { addr: 'your-sol-address-here' },             // REPLACE with your solana address
    },

    // ============================================
    // APPS — your app store links
    // Leave url as '' to hide
    // ============================================
    apps: [
        {
            name: 'Your Desktop App',
            store: 'Microsoft Store',
            url: '#demo',                       // REPLACE with your store URL
            icon: 'windows',
        },
        {
            name: 'Your Mobile App',
            store: 'Google Play',
            url: '#demo',                       // REPLACE with your store URL
            icon: 'mobile',
        },
    ],

    // ============================================
    // MODULES / LEARN — link to your courses/content
    // Leave url as '' to hide this tile entirely
    // ============================================
    modules: {
        title: 'Courses & Resources',
        subtitle: 'Your content description here',
        url: '#demo',                           // REPLACE with your courses URL
    },

    // ============================================
    // CONTACT — business email
    // Leave email as '' to hide
    // ============================================
    contact: {
        email: 'you@yourdomain.com',
        label: 'Business Inquiries',
    },
};
