# SING’OKEY — next Customer release

Your Stage. Your Music. Your Moment.

**Release candidate notes — prepared from Android main through December 17, 2026. Publish these notes with the replacement Customer APK after building, signing and testing it. The currently published v1.0.9 APK does not contain all these improvements.**

## What's new since v1.0.9

### Flagship Stage — big-screen karaoke
- Premium Flagship mode for Android TV and landscape phones/tablets; portrait continues to use Standard Stage.
- Original stage artwork and title screen, locally bundled fonts, responsive full-screen layouts, clearer lyrics, theme-matched remotes and improved D-pad focus.
- Compact keypad, searchable Songbook with number/ABC entry, queue and Soundcard docked alongside the lyrics; menus remain inside the stage panel rather than covering the song.
- One-tap access to 26 theme-aware Premium tools, with guided presets for performance, events, song management and setup. Pitch guide and shared controls preserve the selected stage mode.
- Improved TV and 720p/older WebView layouts, Settings/Features readability, video-background recovery, score celebration and fanfare-safe next-song continuation; improved SoundFont loading and TV APK installation handoff.

### YouTube AI Karaoke Creation (Premium pilot)
- Browse and preview eligible karaoke videos using improved mobile result cards, search filters, quality selection, saved media and download queue.
- Choose **Create karaoke with AI** to recognize lyrics visibly displayed on an eligible karaoke video and create a local karaoke song with backing audio. Intended for authorized karaoke content, not general vocal-song transcription.
- Recognized lyrics use the native SING’OKEY lyric renderer, including configured word-by-word colors, timed underline/highlighting, animations and intro countdowns.
- Source-video timing analysis follows available visual lyric cues to improve synchronization; structured recognition, recovery, cancellation and progress handling make processing more resilient. Timing is estimated when usable visual cues are absent; results vary by video.
- Save music separately and use downloaded video as a silent stage background so background audio does not interfere with karaoke.
- Requires internet, verified Premium entitlement or authorized testing access, supported media and available recognition service capacity. Only use content you own or have permission to use.

### Custom Soundcard & Party Hub
- Add up to 24 custom audio effects to available slots; preview, rename, remove, favorite and adjust volume from the imported-effect library.
- Trigger sound effects alongside karaoke playback in Standard or Flagship Stage; use swipe-up reaction/Soundcard trays and a collection of 12 live reactions.
- Digital Soundcard microphone controls and vocal effects, preset-driven performance tools, singer profiles, stage modes, paired phone microphone and guest voting where supported.
- Compact Smart Remote with live effects, paired browsing and song reservation; mirror TV stage state to a paired phone on trusted local Wi-Fi.

### Recording & sharing
- Improved screen-recording finalization and recovery; prior saved videos are protected if a new recording fails.
- Saved stage recordings use a subtle SING’OKEY watermark instead of the red live recording badge.
- Digital screen recording mixes eligible karaoke playback with the microphone where Android supports simultaneous audio capture. Share saved video and continue using separate microphone/mixed-audio WAV recording tools.
- Screen and playback capture require system consent, microphone permission and a supported Android 10+ device; audio routes, device policy and headphones can affect the mix.

### Lyrics, local media and other polish
- Enhanced LRC word timing, imported local LRC files, synced media lyrics and optional LRCLIB lookup.
- Local media shuffle/repeat, independent A–B practice loops, fit/fill controls and separate audio/video-background handling.
- Responsive layouts, stage and remote focus, restored App-Wide Flowing Glow motion, improved Premium tool access and developer-details strip sizing.
- Improved premium verification and AI recognition error handling. Existing local songs, presets, settings and signed-update continuity remain important release checks.

## Lifetime Premium at a glance

- Appearance: Cobalt, Gold, iOS Glass, Crystal and Soft Touch keypad themes; Carbon, Metal, Gold and Neon textures; Dock navigation, flowing glow, personal stage backgrounds, photo slideshows, saved stages, enhanced lyric palettes and animations, idle showcase, interlude, intro and song-readout designs and custom supported GIF/PNG banners.
- Audio and performance: Digital Soundcard, advanced vocal effects, custom effects library, practice loops, vocal presets, SoundFont management and per-song profiles, scores/personal bests, automatic volume matching, audio recording, screen video recording and sharing.
- TV and events: Flagship Stage, independent TV style, singer/audience display controls, host moderation, guest QR requests, singer rotation, event presets, event branding, phone remote, compatible mirroring, reactions and Party Hub.
- Song library: Smart lists, saved karaoke sets, tags and notes, duplicate finder and playlist cleanup.
- Online media: Eligible media downloads, audio-only and silent background saves, AI Lyrics Studio pilot and online lookups.
- Account: Google sign-in and purchase restoration; settings sync remains subject to supported backend availability.

## Before publishing
- Build from current Android main using the original release signing key and a versionCode greater than 29 with a new version name.
- Verify installation over v1.0.9 without uninstalling and check the Standard and Flagship layouts on real phone/TV hardware.
- Test AI creation and lyric timing with authorized karaoke media, recording playback plus voice, watermark and recording recovery.
- Attach only the signed **Customer** APK to the new stable release; never include developer builds, secrets or signing keys.
- Recommended canonical asset pattern: `SINGOKEY-v<versionCode>-<versionName>.apk` (for example `SINGOKEY-v30-1.0.10.apk` if those versions are selected). The official website's release selector will pick up an eligible new stable APK.
- Keep v1.0.9 downloadable until the replacement is published and verified. Preserve historical release notes.
