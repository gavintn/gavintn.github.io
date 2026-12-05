---
title: fling to destroy
order: 1
status: in progress
blurb: roblox game where you launch your avatar through destructible worlds
---
## overview

a roblox game. you launch your avatar as a ragdoll from a launcher, fly as far as you can through destructible worlds, and earn cash from what you smash. the cash buys better launchers. I started it on 22 november 2026 and it has about 150 commits so far.

## what's in it

- three worlds so far: farm, suburbs and city
- 15 launcher types, including a slingshot, cannon, catapult, rocket sled and wrecking crane
- crates that give you launchers, with rarer variants and an index to collect them
- rebirths, plus an upgrade tree (luck, cash, boosts, control)
- game passes, daily rewards, contracts, leaderboards and avatar customization
- server events such as a meteor shower, low gravity and a golden building

## how it's built

- the server decides all cash, purchases and damage. the client only sends intent, like aim and power, and the server checks it. this stops cheating.
- the scripts live in a git repo and sync to roblox studio with rojo.
- there is a collision scan and a z-fighting scan that I run after every map change.
- the icons, thumbnails and launcher art are made with blender and scripts.

## how I made it

I design the game and decide what goes in it, and claude writes most of the code. I'm learning luau as I go.

## status

in progress. I'm working on balancing and retention features.
