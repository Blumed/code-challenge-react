# ArtLook SPA

A gallery style website which uses artworks from the Art Institute of Chicago API.

Libraries: React + TypeScript + Vite + Biome + Tanstack Router + React Testing Library + vitest
API: https://api.artic.edu/docs/#introduction

## Thoughts

- After looking around at a few public api's I have settled on the Art Instatute of Chicago. I have never used it before. Api is well organized and comes with some really nice features out of the box. Found some holes in their documentation but for the most part it is well done. It doesn't require an api key which makes viewing this code challenge simpler. The one downside after loading it in and building the project I have noticed there are some artworks that have missing data. I will provide some fallbacks for this scenario.
- Started the project with `tanstack-query` since I have used it extensively on previous projects. Instead I chose to go with `tanstack router` since it gives me querying and routing all in one. The router devtool is pretty neat and helpful for troubleshooting initial setup. Plus I wanted an excuse to use it on a real project.
- Some api values in the api are incsonsistenly finished. I have set fallback values where necessary. Example some content comes with html in it which needed sanitization.

## Goals

- Offer large format images for people to be able to download and use for their own art process
- Search feature for querying and rendering data from the api
- Pagination feature for shareable routes
- Utilize page transitions animations
- light and dark mode styles
- Add as much accessibility as time provides

## Checklist

[ x ] write tests for api

[ x ] write tests for UI

[ x ] site needs to be responsive and in all breakpoints

[ x ] project has no `any` and everything passes `pnpm type-check`

[ ] use srcset for proper responsive images.

[ x ] add robots.txt

[ ] add meta tags to each page. Each page will have a unique title, description, og, twitter.

[ ] create logo and favicon

[ ] preload fonts locally from static folder

[ ] styled 404 page

[ x ] add api gaurdrails and fallbacks when possible

[ x ] Double check animated UI has `prefers-reduced-motion`

[ x ] Double check all imports are organized

[ x ] Make sure everything is commented appropriately

[ x ] Go through and remove all unused code. Make sure css variables are used in all places.

[ x ] Check site in safari

[ x ] Check site in firefox
