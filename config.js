// Discord sign-in and sync run on Netlify (see README → "Turn on Discord sign-in").
// The Discord keys live in Netlify's environment variables, never in this file.
// Set cloudSync to false to hide sign-in and keep everything on the device only.
window.BEYX_CONFIG = {
  cloudSync: true
};
