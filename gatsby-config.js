// STRAVA_SWEEP_DAYS=N refetches the last N days instead of only activities newer
// than the last cached one, picking up runs uploaded late with an older start date.
const sweepDays = Number(process.env.STRAVA_SWEEP_DAYS)

module.exports = {
    plugins: [
        {
            resolve: `gatsby-source-strava`,
            options: {
                debug: true,
                activities: sweepDays
                    ? { after: Math.floor(Date.now() / 1000) - sweepDays * 86400 }
                    : undefined
            }
        },
        {
            resolve: '@chakra-ui/gatsby-plugin',
            options: {
              /**
               * @property {boolean} [resetCSS=true]
               * if false, this plugin will not use `<CSSReset />
               */
              resetCSS: true,
              /**
               * @property {boolean} [isUsingColorMode=true]
               * if false, this plugin will not use <ColorModeProvider />
               */
              isUsingColorMode: true,
            },
        },
        `gatsby-plugin-typescript`,
    ],
};
