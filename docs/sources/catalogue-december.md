# Firmware directory — 8 December 2026

The [firmware atlas](https://dd-next.github.io/fm1-lab/firmware.html) contains **68 distinct FM-1 firmware projects**, **117 update entries after 18 November and through 8 December**, and **13 separately counted tools and services**. This is a curated survey of these projects, not a claim that the entire ecosystem has been catalogued or physically tested.

## Selection and evidence

The [aroum community index](https://github.com/aroum/fm1-custom-fw) supplied discovery leads. Its current table contained 307 entries, including related tools, variants and non-musical experiments. Each selected project was checked against its own README, release history and device-package evidence. A fork counts when it represents a distinct instrument or workflow; multiple versions of one project count once. Tools, bootloaders, emulators, web-only previews and wrong-device releases do not count toward 68.

The resulting collection has 67 distinct canonical GitHub repositories plus the manufacturer's stock firmware. Nine projects use untagged installer or repository packages and are labelled **Source snapshot** instead of inheriting a misleading upstream version. Their notes identify the available build. A published package establishes availability, not successful operation on every hardware revision.

The machine-readable [directory data](../../assets/data/firmware-directory.json) records the exact repository, inspected revision when available, release/build date, license boundary, original installation route, hardware caveat and primary evidence links for each project. Evidence dates are 2026-12-08. This site hosts original descriptions and catalogue data; it does not mirror firmware binaries or third-party installers.

## What the update count means

The timeline includes 98 GitHub release entries and 19 explicitly dated installer/package updates. Eighteen of the latter come from JIANT's FM-1 installer history and one from zp12's README-dated package. They are **update entries**, not 117 projects or 117 independent firmware families. Dates without an authoritative device release remain unknown.

Latest means the latest identified FM-1 build available within this research cutoff, including a pre-release when explicitly labelled. GitHub's `prerelease: false` is not a claim of stability: project descriptions can still call a release experimental or beta. A stable alternative is linked where established. The timeline is an editorial summary; the original release notes remain authoritative.

## Significant changes and distinctions

- [Felucca 1.8.3](https://github.com/hugelton/Felucca/releases/tag/v1.8.3) fixes macOS 13–15 USB audio enumeration and TRIO retrigger clicks; [1.8.4](https://github.com/hugelton/Felucca/releases/tag/v1.8.4) addresses newer LCD panels. The current README says development has moved to Fune; the successor is linked but not counted as another verified FM-1 entry here.
- [Melodee 2.0.0-beta.1](https://github.com/keremimo/melodee/releases/tag/v2.0.0-beta.1) uses separately installed engine modules and a changed storage layout. Old 1.x data needs the documented conversion route. The earlier stable 1.6.1 remains visible; the current README alone would miss the beta.
- [Dinghy 0.6.1](https://github.com/zvenson/dinghy/releases/tag/v0.6.1) adds the manufacturer's measured display initialization sequence after 0.6 introduced reusable platform helpers.
- FoMni 0.5.1 and several other projects address newer displays; newer-flash support is documented separately from display support. A shared ancestor is not sufficient compatibility evidence.
- CoralFlower 8.0.1 addresses long autosave freezes after 8.0's BLE MIDI, USB keyboard host and pattern additions. Its code ancestry follows ChoralRoot/Felucca despite its position in some community lists.
- JIANT's latest GitHub releases are for MPC previews, while its FM-1 installer contains a separate device history. The catalogue uses the latter, including the documented two-part installation requirement for newer builds.
- B3 organ 0.7.4 ships an FM-1 package but its stated changes concern SMK37. ChoralRoot 0.46 similarly includes FM-1 while chiefly updating another target. Neither is described as a new FM-1 sound-engine improvement.
- B1 and ETCH have actual device packages while their authors leave physical qualification incomplete. Tonitor's UC25HQ80 support is a code-level claim, not a reported test on that chip. These limitations remain on their project cards.

## Official firmware and code walkthrough

The manufacturer's live download catalogue and [release notes](https://yms-file-store.oss-cn-hongkong.aliyuncs.com/software/releaseNote/firmware/FM-1.txt) still identify stock **V16, 21 October 2026**. Its eight timbral parts share 20 voices; its standard DX7 bank export excludes arrangement, samples, extra envelopes and global settings.

[FM1 Open V14](https://github.com/m-vave/fm1_open/releases/tag/V14), dated 19 October, remains a separate project. Its inspected default-branch head is still `4c7496daac04a95ff10d1afdcc8f9ead2dbabc41`, so the pinned code walkthrough remains valid as a historical source reference. Public application and browser synthesis code do not expose the native binary engine's implementation. Projects, samples and independent DX7 banks have separate export paths.

[Clipper 1.3.1](https://github.com/isod89/clipper-fm1/releases/tag/v1.3.1) and SLOOP 2.8.5 remain current in their inspected release histories. The absence of a newer release is preserved, rather than inventing an update. Clipper's newer-flash recovery instructions are specific to its existing loader, not a generic flashing recipe.

## Services and installation guide

The tools section distinguishes official and community workbenches, DX7 editors, firmware managers, emulation, and recovery utilities. TransitFM1 and m-bootloader are tools, not additional musical firmware entries. The guide links to original installation instructions and uses a local checklist; no USB or MIDI permission is requested by this site.

A read-only link audit checked 330 unique click targets. The DX7 librarian's old GitHub Pages URL returned 404 and was replaced with the repository's current [fm1-editor.com](https://fm1-editor.com/) homepage. A third-party Open Guitar demo returned 403 and was omitted; its original repository remains linked. HTTP success verifies reachability at the time checked, not an installer's behavior.

## Validation and maintenance

`npm run check` validates unique identities, at least 50 projects, allowed categories and families, required primary evidence, exact date windows, original HTTP(S) links and consistency with the seven-project field-guide comparison. It also exercises search, sorting, beta selection and unsafe-URL rejection. Browser QA covers filtering, dialogs, comparison limits, direct links, checklist persistence, the error/retry path, and desktop/mobile layouts.

When refreshing the catalogue, check release assets for **FM-1**, not just a repository's latest tag. Preserve pre-release and hardware-testing caveats, update primary evidence dates, and keep packages at their original sources. A browser demo, emulator or successful build is not a physical-device test. No physical FM-1 was used for this survey.
