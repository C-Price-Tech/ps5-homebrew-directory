# PS5 Homebrew & Mods Directory

Minimalist dark-mode static directory of open-source PS5 homebrew, mods, emulators, ports, and documentation links. https://ps5-homebrew-directory.c-price-tech.workers.dev/

## What's inside

- `index.html` — single-page frontend with search, category tabs, and firmware filter chips
- `styles.css` — dark-mode styles (zero dependencies)
- `app.js` — client-side search, category tabs with live counts, firmware chips, copy-to-clipboard
- `links.json` — curated link data (170 entries across 6 categories)
- `README.md` — this file
- `CHANGELOG.md` — release history

## Contents

- [Entrypoints & Loaders (21)](#entrypoints-and-loaders)
- [Core Toolboxes & Kernel Mods (42)](#core-toolboxes-and-kernel-mods)
- [Docs/Trackers/Dev (20)](#docs-trackers-dev)
- [Backup/Storage/Media (40)](#backup-storage-media)
- [Emulators & Ports (39)](#emulators-and-ports)
- [GTA VI Mods (8)](#gta-vi-mods)

<a id="entrypoints-and-loaders"></a>
## Entrypoints & Loaders

**21 entries**

| Name | Firmware | Status | Notes |
|---|---|---|---|
| [Relapse Exploit](https://github.com/manos555555/Relapse-Exploit) | 7.00 - 13.60 | active | PS5 kernel exploit with offline support. Browser and kernel chain by ntfargo; manos555555 fork is the active iteration after upstream archiving. |
| [ps5-14xx-host (ElNino)](https://github.com/Edigax/ps5-14xx-host) | 14.00 - 14.42 | active | Minimal AutoStart WebKit & kernel exploit host. Standalone offline PS5 14.xx WebKit AutoLoader. Rebuilt on upstream BreadJS/elnino & itsPLK/ps5-webkit-autoloader. |
| [elfldr](https://github.com/ps5-payload-dev/elfldr) | All (loader-dependent) | active | Resident userland background ELF loader daemon (port 9021). First hop for sending payloads to a jailbroken PS5. |
| [ps5-hen](https://github.com/cragson/ps5-hen) | 1.00 - 4.51 | active | Homebrew Enabler based on an HV exploit chain. Defeats the Hypervisor on firmware <= 4.51. Requires PS5 Payload SDK. |
| [Byepervisor-Reborn](https://github.com/PS5Dev/Byepervisor-Reborn) | 6.xx - 13.60 | active | Public HV exploit for PS5. Part of the PS5Dev research & development organization. |
| [Y2JB](https://github.com/Gezine/Y2JB) | Multiple (see repo) | active | PS5 jailbreak payload by Gezine. Releases page shows v1.6. |
| [LegacyJB](https://github.com/Phoenixx1202/LegacyJB) | 14.42 | active | Jailbreak service targeting firmware 14.42 by Phoenixx1202. |
| [nanoDNS](https://github.com/drakmor/nanoDNS) | Multiple (see repo) | active | DNS payload for PS5 by drakmor. Release v0.4a. |
| [PS5-LiteJB](https://github.com/Edigax/PS5-LiteJB) | Multiple (see repo) | active | Lightweight PS5 jailbreak by Edigax. Release v1.0.3. |
| [ps5-webkit-autoloader](https://github.com/itsPLK/ps5-webkit-autoloader) | Multiple (see repo) | beta | WebKit AutoLoader for PS5 by itsPLK. Pre-release v0.9.1. |
| [ps5-y2jb-autoloader](https://github.com/itsPLK/ps5-y2jb-autoloader) | Multiple (see repo) | active | Y2JB AutoLoader for PS5 by itsPLK. Release v1.2.0. |
| [Byepervisor](https://github.com/PS5Dev/Byepervisor) | Multiple (see repo) | active | Public HV exploit for PS5 by PS5Dev organization. Separate repo from Byepervisor-Reborn. |
| [PS5-Lapy-JB-Daemon](https://github.com/ArkSama/PS5-Lapy-JB-Daemon) | Multiple (see repo) | active | PS5 Jailbreak daemon by ArkSama. |
| [ps5-blu-point-autoloader](https://github.com/Darkatek7/ps5-blu-point-autoloader) | Multiple (see repo) | active | BLU point AutoLoader for PS5 by Darkatek7. |
| [ps5-firmware-pin](https://github.com/lvndry/ps5-firmware-pin) | Multiple (see repo) | active | Firmware pinning utility for PS5 by lvndry. |
| [remote_lua_loader](https://github.com/shahrilnet/remote_lua_loader) | Multiple (see repo) | active | Remote Lua Loader for PS5 by shahrilnet. |
| [ps5-payload-portal](https://github.com/mja00/ps5-payload-portal) | Multiple (see repo) | active | Payload portal for PS5 by mja00. |
| [MaxHEN](https://github.com/EzioRamesha/MaxHEN) | Multiple (see repo) | active | Unified PS5 and PS4 Homebrew Enabler by EzioRamesha. Release v1.0.303. |
| [ElNino](https://github.com/BreadJS/elnino) | 14.00 - 14.42 | active | PS5 WebKit jailbreak chain for firmware 14.00-14.42 by BreadJS, Ascend & GK1899. Opens in the PS5 browser and runs automatically. Covers 14.00, 14.10, 14.20, 14.22, 14.23, 14.40 and 14.42. |
| [ElNino Autoloader (eymenhuda)](https://github.com/eymenhuda/elnino-autoloader) | 14.00 - 14.42 | active | Offline ElNino WebKit autoloader installer for PS5 14.00-14.42. Embeds the ElNino page in the installer ELF, cached via AppCache, installed on the homescreen as an app. No PC, DNS or web server required. |
| [ps5-payloads-mirror](https://github.com/itsPLK/ps5-payloads-mirror) | Multiple (see repo) | active | Mirror of PS5 payloads by itsPLK. Repository listing available payload ELF files for jailbroken PS5. |

<a id="core-toolboxes-and-kernel-mods"></a>
## Core Toolboxes & Kernel Mods

**42 entries**

| Name | Firmware | Status | Notes |
|---|---|---|---|
| [etaHEN](https://github.com/etaHEN/etaHEN) | Multiple (see repo releases) | active | AIO Homebrew enabler payload. GPL-3.0. Includes Toolbox, plugins, Kstuff, FTP and payload support. |
| [onionHEN](https://github.com/aydencharles/onionHEN) | Multiple (see repo releases) | active | Modular PS5 payload stack combining system preparation, ShellUI Toolbox, payload management, game overlays, cheats, and runtime services. |
| [ElKerninoStuff (kstuff-ng-14.xx)](https://github.com/Fenix46/kstuff-ng-14.xx) | 14.xx | active | Community continuation of kstuff-ng. FPKG support, FSELF loading, integrated rest-mode handling. Requires existing exploit and compatible payload loader. |
| [HyperHEN](https://github.com/Michele-M-Media/HYPERHEN) | Multiple (see repo firmware profiles) | beta | Modular all-in-one HEN and Toolbox for PS5. Integration project built on upstream onionHEN, GoldHEN, and PS5 Payload SDK ancestry. |
| [nexHEN](https://github.com/ItsJokerZz/nexHEN) | PS5: any with kernel exploit / PS4: 4.74-14.04 | active | One homebrew enabler for PS4 and PS5 with native toolbox, instant plugins, cheats, and patches. GPL-3.0. |
| [kstuff-lite (EchoStretch)](https://github.com/EchoStretch/kstuff-lite) | Multiple (see repo) | active | Lightweight kstuff for PS5 by EchoStretch. Release v1.11. |
| [kstuff-lite (drakmor)](https://github.com/drakmor/kstuff-lite) | Multiple (see repo) | beta | drakmor's fork of kstuff-lite. Test release 1.2-dr-test2. |
| [kstuff](https://github.com/EchoStretch/kstuff) | Multiple (see repo) | active | Kernel stuff (kstuff) for PS5 by EchoStretch. Release v1.6.7. |
| [ppr-patch](https://github.com/drakmor/ppr-patch) | Multiple (see repo) | active | PPR patch for PS5 by drakmor. |
| [Hen-Companion](https://github.com/iPedriNNz/Hen-Companion) | Multiple (see repo) | active | HEN companion tool for PS5 by iPedriNNz. |
| [PLM-Repository](https://github.com/hiddenkernellab/PLM-Repository) | Multiple (see repo) | active | Payload Loader Manager repository by hiddenkernellab. |
| [veyra-manager](https://github.com/odevnicolas/veyra-manager) | Multiple (see repo) | active | Veyra manager for PS5 by odevnicolas. |
| [ps5-ddd-bypass](https://github.com/Gl0ttis/ps5-ddd-bypass) | Multiple (see repo) | active | DDD bypass for PS5 by Gl0ttis. |
| [Art Swap](https://github.com/griches/PS5_ArtSwap) | Multiple (see repo) | active | Change any PS5 title's home-screen icon and background with art from SteamGridDB, refresh the home screen via ShadowMountPlus |
| [GTA VI Water Sun Fix](https://github.com/Diner0l/GTA6-Water-Sun-Fix) | Multiple (see repo) | active | GTA VI (PS5): sun-on-water fix when behind clouds |
| [Hush](https://github.com/disco-trooper/hush) | Multiple (see repo) | active | Disables PS5 continuous recent-gameplay recording |
| [Lineup](https://github.com/bps2414/lineup) | Multiple (see repo) | active | Arrange PS5 home screen with the controller: lift, carry, drop, pin games |
| [Prospero Themes](https://github.com/Darkatek7/ProsperoThemes) | Multiple (see repo) | active | Theme manager for PS5 home screen: community themes, apply/restore, USB import |
| [Prospero-SK-LSFG](https://github.com/sherkovpt/Prospero-SK-LSFG) | Multiple (see repo) | active | 2x LSFG frame generation for GTA VI on PS5 with in-game menu |
| [ProsperoMenu](https://github.com/StonedModder/Prospero-Menu) | Multiple (see repo) | active | Community expandable overlay system for homebrewed PS5 |
| [PS5 Cleanup](https://github.com/xXBneutzerNameXx/PS5-Cleanup) | Multiple (see repo) | active | Clean up a jailbroken PS5 like new, no reinstall |
| [PS5 Homebrew Tools](https://github.com/ShaneBreazeale/ps5-homebrew-tools) | Multiple (see repo) | active | Diagnostic payloads and host tools for PS5 homebrew |
| [PS5 Medic](https://github.com/strongt1me/ps5-medic-ui-tool) | Multiple (see repo) | active | PS5 Medic: check-up, diagnosis and safe repair for jailbroken PS5 |
| [PS5 OLED Protector](https://github.com/CamdenDk/ps5-oled-protector) | Multiple (see repo) | active | OLED burn-in protection for jailbroken PS5s |
| [PS5 Reborn](https://github.com/manchildtechnologies-ui/PS5-REBORN) | Multiple (see repo) | active | Restore native PSN features on jailbroken PS5 |
| [PS5 Switch](https://github.com/m7md301/ps5switch) | Multiple (see repo) | active | Switch between installed PS5 titles from a web page |
| [PS5 Sync Clock](https://github.com/Zubastic/PS5-Sync-Clock) | Multiple (see repo) | active | Payload for sync time with NTP support |
| [ps5-fsr-framegen](https://github.com/Darkatek7/ps5-fsr-framegen) | Multiple (see repo) | active | AMD FSR 3 frame generation injected into running game on jailbroken PS5 |
| [ps5-usb-vol-max](https://github.com/Fiqiri-Arifi/ps5-usb-vol-max) | Multiple (see repo) | active | PS5 payload fixing quiet USB headsets and UAC1 DACs |
| [ps5-vrr-unlock](https://github.com/hadobedo/ps5-freesync-vrr-unlock) | Multiple (see repo) | active | Unlocks PS5 VRR for FreeSync monitors over HDMI 2.0 |
| [Restart Dashboard](https://github.com/gangouskhan/ps5-restart-dashboard) | Multiple (see repo) | active | Remote dashboard recovery payload for PS5 Payload Manager |
| [TabShifter](https://github.com/xvvulcanvx/PS5-TabShifter) | Multiple (see repo) | active | Move apps between Games/Media tabs, hide offline PSN bloatware |
| [WelcomeHubActivator](https://github.com/ghost1372/WelcomeHubActivator) | Multiple (see repo) | active | PS5 ELF payload that enables the Welcome Hub |
| [Linux Flasher](https://github.com/abrocoma/PS5-Linux-Flasher) | Multiple (see repo) | active | Flash Linux to USB drive from PS5 itself |
| [pLinux5-NG](https://github.com/pLabs5/pLinux5-NG) | Multiple (see repo) | active | PS5 Linux for high FW's |
| [ps5-linux-tuning](https://github.com/fs0ciety404/ps5-linux-tuning) | Multiple (see repo) | active | System-level tuning and fixes for PS5 running Linux |
| [WinBrew 11](https://github.com/KPKev/WinBrew-11) | Multiple (see repo) | active | PS5 homebrew desktop with Windows 11-inspired interface |
| [kstuff-ng](https://github.com/EchoStretch/kstuff-ng) | 1.00 - 14.42 | active | Next-generation PS5 kstuff payload by EchoStretch, built on sleirsgoevy's original kstuff. Supports PS5 firmware 1.00 through 14.42. |
| [PlayStation 5 Jailbreak](https://github.com/PlayStation-5-Jailbreak/) | 7.00 - 13.60 | active | Ecosystem resource collection for PS5 homebrew and jailbreak. Covers Relapse exploit chain, etaHEN homebrew environment, Kstuff, payload loaders, plugins, system utilities, debugging tools, and Linux research. |
| [Brewology PS5 Payloads](https://store.brewology.com/ps5/payloads/) | Multiple (see repo) | active | PS5 payload repository hosted by Brewology. Download ELF payloads for jailbroken PS5 consoles. |
| [PS5 Payload Store](https://ibrahim2100.github.io/exploit/store.html) | Multiple (see repo) | active | Open-source (GPLv3) homebrew app store for PS4/PS5 by LightningMods. Browse and install homebrew apps and updates on the console. Updates itself automatically. |
| [Console Homebrew Hub (PS5)](https://bsk193.github.io/console-homebrew-hub/ps5/payloads/) | Multiple (see repo) | active | All-in-one PS5 homebrew environment with KStuff, FTP, ps5debug-NG, plugin manager, and Itemzflow integration. |

<a id="docs-trackers-dev"></a>
## Docs/Trackers/Dev

**20 entries**

| Name | Firmware | Status | Notes |
|---|---|---|---|
| [PS5Dev](https://github.com/PS5Dev) | N/A | active | PS5 Research & Development organization. Hosts Byepervisor, PS5-UMTX-Jailbreak, PS5SDK, ps5-wiki. |
| [PS5SDK](https://github.com/PS5Dev/PS5SDK) | N/A | active | SDK to build payloads/ELF files compatible with the PS5 WebKit+Kernel Exploit chain loader. GPL-2.0. |
| [ps5-payload-dev/sdk](https://github.com/ps5-payload-dev/sdk) | N/A | active | Core open-source userland C SDK, libc stubs, and linker scripts for PS5 payload development. GPL-3.0. |
| [scenegaming PS5 Firmware Tracker](https://scenegaming.com/en/firmware) | All PS5 firmware | active | Firmware tracker showing versions and exploits for PS5 and other consoles. Tracks public exploit status by firmware range. |
| [psjailbreakinfo](https://the23aces.github.io/psjailbreakinfo/) | All PS5 firmware | active | PS4 & PS5 Firmware Checker. Documents homebrew routes, available methods, and sources per firmware. |
| [ps5-homebrew-starter](https://github.com/MiladRTX/ps5-homebrew-starter) | Multiple (see repo) | active | Guide to make your first PS5 payload and app. Everything builds and runs. Includes elfldr, Payload Manager, ShadowMountPlus, ftpsrv references. |
| [PS5 14.10 Research](https://github.com/ZigZagBoi1/PS5-14.10-Research) | 14.00 - 14.10 | active | Open-source PS5 14.00 Kernel R/W jailbreak research. Full homebrew enablement driven from console-dumped artifacts. No vendor dumps committed. |
| [PS5 14.00 Jailbreak Research](https://github.com/logicalpeyote777/ps5-14.00-jailbreak-research) | 14.00 | active | PS5 14.00 jailbreak research by logicalpeyote777. |
| [PS5 Jailbreak 14.00 Research (devopscodepro)](https://github.com/devopscodepro/ps5-jailbreak-14.00-research) | 14.00 | active | PS5 14.00 jailbreak research by devopscodepro. |
| [PS5 14.10 Jailbreak Research](https://github.com/pastawithpesto/PS5-14.10-Jailbreak-Research) | 14.10 | active | PS5 14.10 jailbreak research by pastawithpesto. |
| [ps5-14.23-kernel-rw](https://github.com/Blitzedzz-3/ps5-14.23-kernel-rw) | 14.23 | active | PS5 14.23 kernel read/write research by Blitzedzz-3. |
| [LOK-X](https://github.com/tekinberkay53-pixel/LOK-X) | Multiple (see repo) | active | LOK-X project by tekinberkay53-pixel. |
| [GT7 PS5 Online](https://github.com/theghostonline1/GT7-PS5) | 7.00 - 13.60 | active | Gran Turismo 7 PS5 online tool |
| [LEGO Dimensions Virtual Toy Pad](https://github.com/SpiderNic96/LegoToypad-VirtualToypadPS5-Homebrew) | Multiple (see repo) | active | LEGO Dimensions on jailbroken PS5 without Toy Pad: virtual toypad, phone remote |
| [PS Export Bridge](https://github.com/corgan2222/ps-export-bridge) | Multiple (see repo) | active | PS5 payload exporting games, trophies, captures to Home Assistant and Prometheus |
| [PS5 Backport GUI](https://github.com/kerrdec97/PS5-Backport-GUI) | Multiple (see repo) | active | PS5 Backport testing beta for Windows, Linux and macOS |
| [PS5 Home Assistant](https://github.com/Marice/ps5-homeassistant) | Multiple (see repo) | active | Jailbroken PS5 as Home Assistant device: temperatures, power, FPS, game over MQTT |
| [PS5 Home Assistant Bridge](https://github.com/Phynix88/ps5-hass-payload) | Multiple (see repo) | active | PS5 payload connecting console to Home Assistant |
| [ps5-solobridge](https://github.com/hebiii994/ps5-solobridge) | Multiple (see repo) | active | PS5 game + system audio on Focusrite Scarlett Solo over USB |
| [PS5LM](https://github.com/cobanov/PS5LM) | Multiple (see repo) | active | llama.cpp on jailbroken PS5: run GGUF models natively |

<a id="backup-storage-media"></a>
## Backup/Storage/Media

**40 entries**

| Name | Firmware | Status | Notes |
|---|---|---|---|
| [ps5upload](https://github.com/phantomptr/ps5upload) | Jailbroken PS5 (loader-dependent) | active | Send games, apps and homebrew to a jailbroken PS5 and manage the console from computer, phone or browser. Free and open source. |
| [ps5-app-dumper](https://github.com/EchoStretch/ps5-app-dumper) | Jailbroken PS5 (loader-dependent) | active | Utility to dump PS5 application files from pfsmnt to connected USB storage. Web interface controls the dump over the network. |
| [ShadowMountPlus](https://github.com/drakmor/ShadowMountPlus) | Jailbroken PS5 (loader-dependent) | beta | Fully automated background Auto-Mounter payload. Detects, mounts, and installs game backups from internal or external storage. UFS, exFAT, PFS support. |
| [ftpsrv](https://github.com/ps5-payload-dev/ftpsrv) | Jailbroken PS5 (loader-dependent) | active | Simple FTP server for jailbroken PS4s and PS5s. Accepts connections on port 2121. |
| [ps5-payloads-mirror](https://itsplk.github.io/ps5-payloads-mirror/) | Jailbroken PS5 (loader-dependent) | active | Automated mirror of useful PS5 payloads (nanoDNS, ps5-dump-forge, ShadowMountPlus, ftpsrv, PKG-Manager, ps5-app-dumper, etc.). |
| [Garlic Save Manager](https://damota.me/payloads-repository/) | Jailbroken PS5 (loader-dependent) | active | PS5 save decrypt/encrypt/browse utility with embedded web UI on port 8082. Third-party payload source for PS5 Payload Manager. |
| [YTune](https://github.com/Tonitsu-oss/YTune) | Multiple (see repo) | active | YTune media player for PS5 by Tonitsu-oss. |
| [Prospero](https://github.com/RiggySix/Prospero) | Multiple (see repo) | active | Prospero store/manager for PS5 by RiggySix. |
| [Prospero-Sender-Ultra-CN](https://github.com/lzq960605/Prospero-Sender-Ultra-CN) | Multiple (see repo) | active | Prospero sender utility (CN build) by lzq960605. |
| [Todo-en-UNO](https://github.com/LenonART/Todo-en-UNO) | Multiple (see repo) | active | Multi-tool all-in-one for PS5 by LenonART. |
| [freedom-network](https://github.com/GronedWaffel/freedom-network) | Multiple (see repo) | active | Freedom network utility for PS5 by GronedWaffel. |
| [BrowserPS5](https://github.com/ramalhoboss/BrowserPS5) | Multiple (see repo) | active | Full web browser for the PS5: WebKit with JavaScript JIT, GPU-rendered, DualSense-driven |
| [claudepsftpconnect](https://github.com/katze6628/claudepsftpconnect) | Multiple (see repo) | active | Jailbroken-PS5 FTP toolkit built with Claude, drivable via agent |
| [Dosyahan](https://github.com/r00tastic/dosyahan) | Multiple (see repo) | active | Browser-based file manager for PS5: NTFS read/write, archives, PKG install, payload launch |
| [Kraken Mount](https://github.com/quer3q/kraken-mount) | Multiple (see repo) | active | Minimalist PS5/PS4 game mounter and Library manager |
| [LZ4 Compression](https://github.com/theghostonline1/PS5-LZ4-Compression) | 4.00 - 4.51 | active | Shrink PS5 games on console with LZ4 asset packs |
| [MaxPack](https://github.com/DeLFuS77/maxpack-ps5) | Multiple (see repo) | active | PS5 payload that mounts, installs and plays games including .p5z |
| [NASBridge](https://github.com/J7mbo/nasbridge-ps5) | Multiple (see repo) | active | Native PS5 homebrew app to browse and install games from your NAS |
| [Parallax Browser](https://github.com/rikleigh/parallax-browser) | Multiple (see repo) | active | Homebrew WebKit browser for jailbroken PS5, with PS VR2 View in VR |
| [PatchDL](https://github.com/knutwurst/ps5-patchdl) | Multiple (see repo) | active | Official updates for PS5 and PS4 games from any browser |
| [ps5-dev-dumper](https://github.com/geodox/ps5-dev-dumper) | Multiple (see repo) | active | Interactive on-console file dumper for PS5 homebrew development |
| [ps5-discord-rpc](https://github.com/percdotdev/ps5-discord-rpc) | Multiple (see repo) | active | Standalone PS5 payload showing running game on Discord profile |
| [PS5Rec](https://github.com/Edigax/PS5Rec) | Multiple (see repo) | active | Native PS5 gameplay and screen recorder payload |
| [SoundBridge](https://github.com/Xnos666/SoundBridge-PS5) | Multiple (see repo) | active | Stream PS5 game audio to PC headset with ~50ms delay |
| [Stream8](https://github.com/psksuffsmp/ps5-stream8) | Multiple (see repo) | active | Experimental PS5 hardware H.264 browser streaming payload for FW 13.60 |
| [Tailscale PS5](https://github.com/icepuente/tailscale-ps5) | Multiple (see repo) | active | Tailscale on jailbroken PS5: native tsnet node via patched Go runtime |
| [Trofy](https://github.com/eudanh/Trofy) | Multiple (see repo) | active | PS5 homebrew for browsing game library, playtime and trophy progress |
| [UniMount](https://github.com/leobbaroni/ps5-unimount) | Multiple (see repo) | active | UniMount: one PS5 mount payload for game folders, disk images, .pkg files |
| [Virtual Infinity Portal](https://github.com/SpiderNic96/VirtualInfinityPortal-PS5) | Multiple (see repo) | active | Play Disney Infinity 2.0 and 3.0 on jailbroken PS5 without physical base |
| [Jobee'sLair](https://github.com/JVK3R/JobeesLair) | Multiple (see repo) | active | Standalone PS5 homebrew indexer and media framework |
| [PS5 Nano Store](https://github.com/victorgmbraga/ps5-nano-store) | Multiple (see repo) | active | On-console PS5 homebrew shortcut store and offline WebKit payload launchers |
| [Ghost Play](https://github.com/theghostonline1/Ghost-Play) | Multiple (see repo) | active | Media player for jailbroken PS5: files, shares, media servers, IPTV and torrents |
| [Jelly5](https://github.com/02dnot/Jelly5) | Multiple (see repo) | active | Native Jellyfin and Emby client for jailbroken PS5 |
| [Nuvio PS5](https://github.com/theghostonline1/Nuvio-PS5) | Multiple (see repo) | active | Nuvio as a PS5 app with native 4K HDR player |
| [PlayPod](https://github.com/manchildtechnologies-ui/PlayPod) | Multiple (see repo) | active | SMB music player for jailbroken PS5 |
| [Prospero Hi-Fi](https://github.com/Anime0t4ku/Prospero-Hi-Fi) | Multiple (see repo) | active | Music Player for homebrew PS5 with lossless audio focus |
| [PSBox Cloud Gaming](https://github.com/RafaelNGP/psbox-cloud-gaming) | Multiple (see repo) | active | Xbox Cloud Gaming app for PS5 Homebrew |
| [PSCapture](https://github.com/fstat13/PSCapture) | Multiple (see repo) | active | Turn jailbroken PS5 into a capture card on your PC |
| [twitch-ng](https://github.com/Tenno6/ps5-twitch-ng) | Multiple (see repo) | active | Stream jailbroken PS5 to Twitch and YouTube from console itself |
| [XPS5](https://github.com/ramalhoboss/XPS5) | Multiple (see repo) | active | X (Twitter) as a native app for jailbroken PS5 |

<a id="emulators-and-ports"></a>
## Emulators & Ports

**39 entries**

| Name | Firmware | Status | Notes |
|---|---|---|---|
| [LakeSnes](https://github.com/ps5-payload-dev/LakeSnes) | Multiple (see repo) | active | SNES emulator in C. Part of the ps5-payload-dev userland development organization. |
| [yquake2](https://github.com/ps5-payload-dev/yquake2) | Multiple (see repo) | active | Yamagi Quake II client port for PS5. Native home-screen app. |
| [FBNeo PS5](https://github.com/MisterTemaki/fbneo-ps5) | Multiple (see repo) | active | FinalBurn Neo arcade emulator port for PS5 as a native home-screen app. Arcade games only, distributed without ROMs. |
| [LUAp0rt](https://github.com/TheNxtBigThing8/LUAp0rt) | Multiple (see repo) | active | Reusable runtime and multi-system emulation platform for PS5. GBA, SNES, PS1, and N64 from a USB drive. GPLv2+. |
| [RetroArch PS5](https://github.com/mihawk-99/PS5_RetroArch) | Multiple (see repo) | active | Native RetroArch homebrew title for jailbroken PS5. Supports 35 cores & 44 systems with Vulkan graphics. |
| [PS5 SDL](https://github.com/ps5-payload-dev/SDL) | Multiple (see repo) | active | PS5 port of Simple DirectMedia Layer 2.0. zlib license. Foundation for GUI homebrew ports. |
| [GoW-Ascension-PS5](https://github.com/iHaiDeeZ/GoW-Ascension-PS5) | Multiple (see repo) | active | God of War: Ascension port for PS5 by iHaiDeeZ. |
| [AstroBotVR2](https://github.com/theghostonline1/AstroBotVR2) | Multiple (see repo) | active | Astro Bot Rescue Mission on PS VR2 on a jailbroken PS5 |
| [Othervisor](https://github.com/bps2414/othervisor) | Multiple (see repo) | active | Play PS VR2 games on homebrew PS5 with Meta Quest headset over Wi-Fi |
| [EglantinePS5](https://github.com/heydemoura/EglantinePS5) | Multiple (see repo) | active | Experimental Nintendo Switch 2 emulator port for PS5 |
| [KB-RPCS3](https://github.com/kamb205/KB-RPCS3) | Multiple (see repo) | active | Unofficial RPCS3 port for PS5 — run PS3 games as native homebrew |
| [Porpoise](https://github.com/elripalda/Porpoise) | Multiple (see repo) | active | Native GameCube and Wii emulator for jailbroken PS5, powered by Dolphin |
| [ProsperoEden](https://github.com/Swordpdf/ProsperoEden) | Multiple (see repo) | active | Experimental Eden port for PS5 |
| [ProsperoEden Encore](https://github.com/niakw/ProsperoEden-Encore) | Multiple (see repo) | active | ProsperoEden Encore Switch 1 + 2 emulator PS5 FW 13.60 |
| [PS5-ECAM](https://github.com/premohq/PlayTendoh) | Multiple (see repo) | active | All-in-one emulator for PS5 homebrew: Wii U, 3DS, DS, Switch, GameCube, Wii |
| [PS5X360](https://github.com/BrinooTk/PS5X360) | Multiple (see repo) | active | Experimental Xbox 360 emulator for PS5 built on Xenia Canary |
| [PSXS5](https://github.com/SynoPiia/PSXS5) | Multiple (see repo) | active | PlayStation 1 emulator natively on jailbroken PS5, based on PCSX-ReARMed |
| [SwanStationPS5](https://github.com/darkxex/SwanStationPS5) | Multiple (see repo) | active | PlayStation 1 emulator natively on jailbroken PS5, based on SwanStation |
| [A2 Racer II](https://github.com/Marice/a2-racer-2-ps5) | Multiple (see repo) | active | A2 Racer II as a native PS5 homebrew title |
| [Conker's Bad Fur Day: Recompiled](https://github.com/Samclay8/CBFD-Recompiled-PS5) | Multiple (see repo) | active | Conker's Bad Fur Day: Recompiled as a native PS5 homebrew title |
| [DevilutionX](https://github.com/griches/PS5_DevilutionX) | Multiple (see repo) | active | DevilutionX for PS5: installed title with controller, keyboard and mouse |
| [DK64 Rekongpiled](https://github.com/Samclay8/DK64-Rekongpiled-PS5) | 4.00 - 4.51 | active | DK64: Rekongpiled ported to PS5 as native homebrew |
| [Doom 3 BFG](https://github.com/griches/PS5_Doom3) | Multiple (see repo) | active | Doom 3 BFG Edition on PS5: RBDoom3BFG on Vulkan |
| [Echoes of Wisdom PS5 Recomp](https://github.com/Cloudiny/eow-ps5-recomp) | Multiple (see repo) | active | Native PS5 static recompilation of Zelda: Echoes of Wisdom |
| [Forgotten Warrior Remastered](https://github.com/youss17x/Forgotten-Warrior-PS5) | Multiple (see repo) | active | Native PS5 port of Forgotten Warrior Remastered |
| [Frequency Remaster](https://github.com/thesmokesession-bit/frequency-remaster) | Multiple (see repo) | active | FreQuency (PS2, 2001) rebuilt natively for PS5 homebrew |
| [Green Hat Boy (OoT)](https://github.com/Vampinity/GreenHatBoy) | Multiple (see repo) | active | Emulator test builds, patches and test logs for jailbroken PS5 |
| [Monster Hunter Generations Ultimate](https://github.com/Fiqiri-Arifi/MHGURecomp-PS5) | Multiple (see repo) | active | Monster Hunter Generations Ultimate native PS5 port |
| [NFS Most Wanted (2005)](https://github.com/lavavex/nfs-blackbox-ps5) | Multiple (see repo) | active | EA Black Box Need for Speed games as homebrew apps on jailbroken PS5 |
| [OpenMCM2 for PS5](https://github.com/Stormy-Dev/openmcm2-ps5) | Multiple (see repo) | active | OpenMCM2 for PS5 |
| [Rush 2 Recompiled](https://github.com/Marice/rush2-ps5) | Multiple (see repo) | active | Rush 2 Recompiled as a native PS5 title |
| [Super Mario Sunshine](https://github.com/griches/PS5_Sunshine) | Multiple (see repo) | active | Super Mario Sunshine on PS5: homebrew port |
| [Super Mario World PS5](https://github.com/thesmokesession-bit/smw-ps5) | Multiple (see repo) | active | Native Super Mario World port for jailbroken PS5 |
| [SuperTuxKart](https://github.com/Marice/stk-ps5) | Multiple (see repo) | active | SuperTuxKart 1.5 ported to native PS5 homebrew |
| [Turtles in Time PS5](https://github.com/thesmokesession-bit/tmnt4-ps5) | Multiple (see repo) | active | Teenage Mutant Ninja Turtles IV: Turtles in Time - PS5 homebrew port, 4K/60, true 16:9 |
| [Wave Race 64 Recompiled](https://github.com/Marice/wave-race-64-ps5) | 4.00 - 4.51 | active | Wave Race 64: Recompiled as a native PS5 title |
| [Wind Waker HD](https://github.com/griches/PS5_WindWakerHD) | Multiple (see repo) | active | Unofficial PS5 homebrew port of ZeldaWWHDRecomp |
| [RE7-PSVR2](https://github.com/theghostonline1/RE7-PSVR2) | 7.00 - 13.60 | active | Play RESIDENT EVIL 7 biohazard in PS VR2 on jailbroken PS5 |
| [Playden](https://github.com/leolobato/playden-ps5) | Multiple (see repo) | active | Play Steam library Windows games on jailbroken PS5 |

<a id="gta-vi-mods"></a>
## GTA VI Mods

**8 entries**

| Name | Firmware | Status | Notes |
|---|---|---|---|
| [VI-Patch](https://github.com/ZiZc3/VI-Patch) | Multiple (game versions) | active | Patches for Grand Theft Auto VI PS5 (PPSA38500). Works with PS Patch System or the VI-Patch Payload. Supports game versions v01.002.001 and v01.002.002. |
| [ps5-vicefx](https://github.com/windystrife/ps5-vicefx) | Multiple (jailbroken PS5/PS5 Pro) | active | FSR4 upscaling, frame generation (MOTION/FSR3/LSFG), film LUTs, trainer, ViceTuner and VI-Patch integration for GTA VI on PS5 / PS5 Pro. |
| [VIModLoader](https://github.com/flashierpeak/VIModLoader) | 13.42 - 14.42 | active | Runs PC mods (.asi/.dll) for GTA VI on PS5 from a folder. Mod management via console browser. Tested on firmware 14.42 with game version 01.003.001. |
| [Caminos](https://gta6modsource.com/mods/caminos) | Multiple (jailbroken PS5) | active | Open-source GTA VI story trainer for jailbroken PS5: wanted level, god mode, every gun, weapon editor, 1,780 outfits. |
| [Save Garage](https://github.com/NotHGM/save-garage) | All firmware (no jailbreak) | active | Free, open-source save editor for GTA VI story mode on PS5 and Xbox. Edit money, ammo, guns, cars, outfits, stats, levels, 100% checklist, and play as other characters (experimental). No jailbreak required. |
| [ViceHex](https://github.com/spk-c/ViceHex) | All firmware (no jailbreak) | active | Free, open-source GTA VI story-mode save editor and savegame converter for PS5, Xbox, VIctory and Whiplash. Edit money, weapons, stats, health, story progress; convert PS5 saves to Xbox-compatible formats. |
| [Astra XO](https://github.com/jazzbuzz/astraxo-gta6-save-editor) | All firmware (no jailbreak) | active | GTA VI save editor for PS5. No jailbreak. Edit money, weapons, cars, clothing, unlocks, gold plating, camo, all 62 cheats, with backup and restore. |
| [GTA-VI-Save-Lab](https://github.com/htsecurity/GTA-VI-Save-Lab) | All firmware (no jailbreak) | active | Free GTA VI save editor for PS5 story saves, in English and Spanish. Edit money, outfits, 100% checklist parts, cheats, and more. |

## Contributing

Open an issue or pull request with the GitHub URL of an open-source PS5 homebrew or documentation project. Include the project name, category, and applicable firmware range if known.

## Local development

Open `index.html` directly in a browser, or serve with any static file server:

```
python3 -m http.server 8000
```

Then visit http://localhost:8000

## License

Directory itself is unlicensed public domain. Linked projects retain their own licenses.
