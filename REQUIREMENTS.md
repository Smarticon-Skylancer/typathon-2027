# Requirements

This project has **no npm dependencies**. There is nothing to `npm install`, which means it works on a laptop with no internet at the venue.

## Organizer laptop (runs the server)

| Requirement | Details |
|---|---|
| Node.js | **18 or newer** (LTS recommended). Download from https://nodejs.org |
| Node.js for tests | 22 or newer (uses the built-in `WebSocket` client). Only needed for `npm test`. |
| Operating system | Windows 10/11, macOS or Linux |
| Network | A wifi router or phone hotspot that all players are connected to |
| Firewall | Allow Node.js on private networks (Windows asks the first time you run it). Port **3000** by default. |

Check your version with `node -v`.

## Players (browser only, nothing to install)

| Browser | Minimum version |
|---|---|
| Chrome / Edge | 99 |
| Firefox | 112 |
| Safari / iOS Safari | 16 |

A physical keyboard on a laptop gives the fairest results. Phone touch keyboards are slower and autocorrect can interfere, so run phone players in a separate heat.

## Network recommendations

- Use a real router for more than about 10 players. Phone hotspots often limit connected devices.
- Turn off "AP isolation" / "client isolation" on the router, otherwise players cannot reach the organizer laptop.
- Campus wifi often blocks device-to-device traffic. Bring your own router.
- Connect the organizer laptop to the router with a cable if you can.
- No internet connection is needed once the server is running.

## Solo mode only (no server)

Practice and Daily goal work without Node. Open `public/index.html` in any supported browser, or host the `public/` folder on GitHub Pages. Typathon and Organizer need the Node server.
