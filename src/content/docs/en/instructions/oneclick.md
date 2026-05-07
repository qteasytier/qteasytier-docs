---
title: One-Click Multiplayer
---

:::tip
Since version 1.3.1, the room code format has been changed to enhance security. Please update to the latest version as soon as possible.
:::

One-Click Multiplayer is a featured function introduced in QtEasyTier 1.1.0, designed to help users (especially multiplayer gamers) quickly start multiplayer sessions without complex networking knowledge or operations.

### Video Tutorial
<div style="position: relative; width: 100%; padding-bottom: 56.25%;">
  <iframe
    style="position: absolute; width: 100%; height: 100%; top: 0; left: 0;"
    src="//player.bilibili.com/player.html?isOutside=true&aid=116040436619021&bvid=BV1QvcgzAEAM&cid=35937584991&p=1"
    frameborder="0"
    framespacing="0"
    allowfullscreen="true">
  </iframe>
</div>

## Host Operations

1. Click the "I'm the Host" page. Several public servers are added by default.
2. [Optional] You can modify the server list — click the server list button to view and add community public servers, or manually enter your own.
3. Click the "Start Multiplayer" button. The program will automatically generate a random room code and display the current player count in real time.
4. Share the room code with your friends so they can join the room.
5. [Optional] You can assign a number to each guest (1–253, agreed upon beforehand; must be unique). Guests joining with a fixed number will receive a fixed virtual IP address, which is useful for games or mods that depend on client IP addresses.

![Host Room Interface](/images/instructions/oneclick/host-room.png)

## Guest Operations

1. Click the "I'm a Guest" page, enter the room code provided by the host, and click "Start Multiplayer" to join.
2. [Optional] You can enter the guest number agreed upon with the host to fix your virtual IP address.
3. After successfully joining, the host's virtual IP address will be displayed. Use this address in your game to connect to the host.

![Guest Join Interface](/images/instructions/oneclick/guest-join.png)
