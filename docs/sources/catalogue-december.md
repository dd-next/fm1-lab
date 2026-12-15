# Firmware directory — 15 December 2026

The [firmware atlas](https://dd-next.github.io/fm1-lab/firmware.html) covers **76 distinct projects**. The [latest window](https://dd-next.github.io/fm1-lab/firmware.html?since=latest#updates) has **35 updates from 14 projects on 9–15 December**. The full timeline has 172 entries on 19 November–15 December. The atlas lists 13 tools separately.

## Selection and evidence

The [aroum community index](https://github.com/aroum/fm1-custom-fw) supplied discovery leads. Its 315 entries at this check included variants, tools and non-musical experiments. The [directory data](../../assets/data/firmware-directory.json) links to the original repositories, releases, author instructions and installation routes. Open **Sources & verification** on a project for individual references. This is a curated selection and no physical FM-1 was used.

- The catalogue includes 75 distinct repositories plus stock firmware. Each entry has evidence of an FM-1 device package or installer. A fork needs a distinct instrument or workflow. Versions, emulators and auxiliary services do not increase the project count.
- The previous survey on 8 December covered 68 projects and 117 dated updates. The difference in total entries includes earlier releases of newly covered projects and late additions on the cutoff date. Use the date filter to see only the following week.
- The timeline contains 148 GitHub release entries, 23 public JIANT installer releases and one dated zp12 package. Nine projects identify a package or installer build outside GitHub releases. Seven lack a confirmed publication date and stay off the timeline. Repository activity alone does not set a release date.
- The project version is the latest FM-1 build found by the cutoff. GitHub pre-releases have a distinct label. When the author calls a build experimental despite a regular release tag, the card records that limitation. Older stable alternatives appear where established.
- The [browser demo filter](https://dd-next.github.io/fm1-lab/firmware.html?demo=1#catalog) includes 43 author-hosted previews, simulators and browser instruments. A demo can differ in features, sound and version from the device package. The original hosts operate their own apps and installers.

## New projects in this survey

| Original project | Latest inspected FM-1 build | Why try it |
| --- | --- | --- |
| [SoundPlant](https://github.com/daemon-summoner/fm1-soundplant) | [v2.2.0](https://github.com/daemon-summoner/fm1-soundplant/releases/tag/v2.2.0) | An eight-track beat machine built on LOOM-8, with a generator that can keep your sounds and write a new groove. |
| [SiZhu · 丝竹](https://github.com/du-song/fm1-sizhu) | [sz0049](https://github.com/du-song/fm1-sizhu/releases/tag/sz0049) | Model plucked strings, bowed instruments, winds and percussion with playing techniques under four knobs. |
| [FMini-1 Pro](https://github.com/glamcoder/fmini-1-pro) | [v1.0.0](https://github.com/glamcoder/fmini-1-pro/releases/tag/v1.0.0) | A Model D–style synth with a playable chord mode, strum direction and an arpeggiator. |
| [OFFWORLD](https://github.com/swtdr34mz-afk/OFFWORLD) | [v0.6.0](https://github.com/swtdr34mz-afk/OFFWORLD/releases/tag/v0.6.0) | A cinematic drone synth with detuned oscillators, swelling brass envelopes and a reverb that can freeze. |
| [6 Snowflake 7](https://github.com/sfrey/6snowflake7) | [v0.2-beta](https://github.com/sfrey/6snowflake7/releases/tag/v0.2-beta) | Grow a six-armed snowflake whose arms become the sections of a generative song. |
| [FM1-xchord](https://github.com/xrcstrecords/fm1-xchord) | [v0.4.4](https://github.com/xrcstrecords/fm1-xchord/releases/tag/v0.4.4) | A scale-aware chord controller that sequences notes over USB and Bluetooth LE MIDI. |
| [Arctic Scream](https://github.com/PolarPatch/Arctic-scream-FM-1) | [v2.2.1](https://github.com/PolarPatch/Arctic-scream-FM-1/releases/tag/v2.2.1) | Four tracks of dark drones, feedback and samples evolve under a 64-step sequencer. |
| [Fune](https://github.com/hugelton/Fune) | [v0.0.3-alpha](https://github.com/hugelton/Fune/releases/tag/v0.0.3-alpha) | A cross-platform studio from the Felucca developer with scene chaining, plugins and multiple sequencer views. |

## Changes worth hearing or backing up for

- [Felucca 1.8.5](https://github.com/hugelton/Felucca/releases/tag/v1.8.5) updates the rescue utility for UC25HQ80 flash, smooths incoming MIDI clock and limits USER phrases. Its maintainer's new project [Fune](https://github.com/hugelton/Fune) now has its own FM-1 alpha package. Keep separate projects. Fune songs saved with 0.0.3 cannot be reopened in 0.0.2.
- [Ravel 1.50.0](https://github.com/De-Pattern/Ravel_FM1/releases/tag/v1.50.0) replaces PIANO with HYBRID FM. Preserve a copy and record piano-dependent songs first. [Caravel 2.2.0](https://github.com/bonszaimusic/caravel/releases/tag/v2.2.0) restores NOISE and adds options that affect opening projects in 2.1.
- [OberVave 4.0](https://github.com/zvenson/obervave/releases/tag/v4.0) adds wireless features including Ableton Link. [Rainbow 9](https://github.com/joshbartlettband-web/felucca-rainbow/releases/tag/rainbow-9) adds rhythm and pitch games. [Skiff 2.8](https://github.com/illuminus5/skiff/releases/tag/v2.8) makes MIDI Bank 0 select ANALOG.
- [CoralFlower 8.0.2](https://github.com/FicusFicusov/CoralFlower/releases/tag/v8.0.2) improves recovery after an interrupted autosave. [JIANT's manifest](https://github.com/juanjiant-bit/JIANT/blob/61e942f05db27efe2044df8ed12c308cc68c8cc2/web/PUBLIC_RELEASE.json) identifies the FM-1 installer build V10.9.25. Use the author's two-part installation instructions. The repository's MPC and Live releases belong to other platforms.

## Earlier changes that still matter

- [Felucca 1.8.3](https://github.com/hugelton/Felucca/releases/tag/v1.8.3) fixes macOS 13–15 USB audio enumeration and TRIO retrigger clicks. [1.8.4](https://github.com/hugelton/Felucca/releases/tag/v1.8.4) addresses newer LCD panels.
- [Melodee 2.0.0-beta.1](https://github.com/keremimo/melodee/releases/tag/v2.0.0-beta.1) uses separately installed engine modules and a changed storage layout. Old 1.x data needs the documented conversion route. The earlier stable 1.6.1 remains visible; the current README alone would miss the beta.
- [Dinghy 0.6.1](https://github.com/zvenson/dinghy/releases/tag/v0.6.1) adds the manufacturer's measured display initialization sequence after 0.6 introduced reusable platform helpers.
- FoMni 0.5.1 and several other projects address newer displays; newer-flash support is documented separately from display support. A shared ancestor is not sufficient compatibility evidence.
- B3 organ 0.7.4 ships an FM-1 package but its stated changes concern SMK37. ChoralRoot 0.46 similarly includes FM-1 while chiefly updating another target. Neither is described as a new FM-1 sound-engine improvement.
- B1 and ETCH have actual device packages while their authors leave physical qualification incomplete. Tonitor's UC25HQ80 support is a code-level claim, not a reported test on that chip. These limitations remain on their project cards.

## Official firmware and code walkthrough

The manufacturer's live download catalogue and [release notes](https://yms-file-store.oss-cn-hongkong.aliyuncs.com/software/releaseNote/firmware/FM-1.txt) still identify stock **V16, 21 October 2026**. Its eight timbral parts share 20 voices; its standard DX7 bank export excludes arrangement, samples, extra envelopes and global settings.

[FM1 Open V14](https://github.com/m-vave/fm1_open/releases/tag/V14), dated 19 October, remains a separate project. Its inspected default-branch head is still `4c7496daac04a95ff10d1afdcc8f9ead2dbabc41`, so the pinned code walkthrough remains valid as a historical source reference. Public application and browser synthesis code do not expose the native binary engine's implementation. Projects, samples and independent DX7 banks have separate export paths.

[Clipper 1.3.1](https://github.com/isod89/clipper-fm1/releases/tag/v1.3.1) and SLOOP 2.8.5 remain current in their inspected release histories. Clipper's newer-flash recovery instructions are specific to its existing loader, not a generic flashing recipe.

## Playing on the existing firmware

The [first session](../../session.html) uses the [manufacturer's English manual](https://manualf.oss-cn-hongkong.aliyuncs.com/manual/MIDI-KEYBOARD/FM-1-manual.pdf), pages 1–14, for default key range (MIDI 53–79), the panel, envelope, arpeggio and basic step recording. The PDF still describes the earlier 12-note, 16-step instrument. The [V16 changes](https://yms-file-store.oss-cn-hongkong.aliyuncs.com/software/releaseNote/firmware/FM-1.txt) supersede that description, especially sections 2 and 4–6 on Pattern editing, Voice controls, GLOBE, saving and panic. Instructions branch by installed firmware so unknown or custom builds can follow the playing exercises without assuming the stock controls.

The eight-beat phrases are original. A two-oscillator Web Audio example and click run locally. The browser does not record audio, listen to the FM-1 or send it data.

## Services and installation guide

The tools section distinguishes official and community workbenches, DX7 editors, firmware managers, emulation, and recovery utilities. TransitFM1 and m-bootloader are tools, not additional musical firmware entries. The guide links to original installation instructions and uses a local checklist; no USB or MIDI permission is requested by this site.

The link audit checked project, release, guide and service URLs. The obsolete No Man Sky FM license link now points to the [license in the inspected tree](https://github.com/hericdk/nomanskyFM/blob/8ba483368b3b230fb5f097efb8790d3237606ba7/LICENSE). The zp12 and Tonitor device packages were checked in repository trees. HTTP success only establishes reachability at the time of the check.

## Validation and maintenance

`npm run check` validates unique identities, at least 50 projects, allowed categories and families, required primary evidence, exact date windows, original HTTP(S) links and consistency with the seven-project field-guide comparison. It also exercises search, sorting, beta selection and unsafe-URL rejection. Browser QA covers filtering, dialogs, comparison limits, direct links, checklist persistence, the error/retry path, and desktop/mobile layouts.

When refreshing the catalogue, check release assets for **FM-1**, not just a repository's latest tag. Preserve pre-release and hardware-testing caveats, update primary evidence dates, and keep packages at their original sources. A browser demo, emulator or successful build is not a physical-device test. No physical FM-1 was used for this survey.
