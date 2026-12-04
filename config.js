// ============================================
// ALBUM VOTING CONFIGURATION
// ============================================
// Update this file to manage voting periods and song states

const CONFIG = {
    // Firebase Configuration
    firebase: {
        apiKey: "AIzaSyDOd-hZOFz-bDj7cg6U_o_bYECjogQ3CiY",
        authDomain: "litmab-voting.firebaseapp.com",
        databaseURL: "https://litmab-voting-default-rtdb.firebaseio.com",
        projectId: "litmab-voting",
        storageBucket: "litmab-voting.firebasestorage.app",
        messagingSenderId: "905700324179",
        appId: "1:905700324179:web:c8caee05d0c9662afde7a6"
    },

    // Voting Period Configuration
    // ACTIVE - Straight Talk releases Dec 17, voting opens Dec 17 – Jan 1
    votingPeriod: {
        start: "2026-12-17T00:00:00-05:00",  // December 17, 2026 at Midnight (Eastern Time)
        end: "2027-01-01T00:00:00-05:00",    // January 1, 2027 at Midnight (Eastern Time)
        nextRelease: "2026-12-17T00:00:00-05:00"  // December 17, 2026 at Midnight EST (Straight Talk)
    },
    
    // Next Release Song Title (shown at top)
    nextReleaseSongTitle: "Straight Talk",
    
    // Album Art Path (relative to HTML file or full URL)
    albumArtPath: "assets/album-art.jpg",

    // Song Configuration
    // Track list in order with their states and lyric previews
    songs: [
        {
            number: 1,
            title: "Go Go Go",
            state: "released",  // Options: "released", "votable", "locked"
            releaseDate: "Out July 17",
            lyricPreview: "Neurons lost their firing pins… my skin breaks out and I get high and overeat",
            ameriRockScale: 5,  // 0=Folk/Americana, 10=Hard Rock
            spotifyEmbed: "https://open.spotify.com/embed/track/48ibpv9te6OyvksMa9JwA4?utm_source=generator&si=65832724dd794884"
        },
        {
            number: 2,
            title: "Let's Get Away",
            state: "released",
            releaseDate: "OUT OCT 17",
            lyricPreview: "Cruel girls they play for winners… Some overfit the model, some plain don't make it out",
            ameriRockScale: 1,
            trackFile: "assets/tracks/Let's Get Away.wav",
            spotifyEmbed: "https://open.spotify.com/embed/track/19WtouLpBkIHWcTN4ea3AQ?utm_source=generator&si=a67e8294b4204eb2"
        },
        {
            number: 3,
            title: "Violence",
            state: "released",
            releaseDate: "OUT NOV 17",
            lyricPreview: "You held my wrists up above my head, now I'm wandering through the drug store, I'm full of regret",
            ameriRockScale: 4,
            trackFile: "assets/tracks/Violence.wav",
            spotifyEmbed: "https://open.spotify.com/embed/track/02hBuKf7fpGaIrTrBBaKII?utm_source=generator&si=75fed8d457f1487b"
        },
        {
            number: 4,
            title: "Roles",
            state: "votable",
            lyricPreview: "Every waking thought, wanna hear it come from your lips. When your mind is wrought, want you to seek my solace",
            ameriRockScale: 2,
            trackFile: "assets/tracks/Roles.wav"
        },
        {
            number: 5,
            title: "In Loving Memory",
            state: "locked",
            lyricPreview: "Your mother used to worry but she's tired",
            ameriRockScale: 2,
            trackFile: "assets/tracks/In Loving Memory.wav"
        },
        {
            number: 6,
            title: "Straight Talk",
            state: "won",
            releaseDate: "OUT DEC 17",
            lyricPreview: "Sisyphus was talking shit, but carries on unblind",
            ameriRockScale: 2,
            trackFile: "assets/tracks/Straight Talk.wav"
        },
        {
            number: 7,
            title: "XACTO",
            state: "released",
            releaseDate: "OUT SEPT 17",
            lyricPreview: "You broke me deep to my core knowing' you're better for, not knowing me anymore",
            ameriRockScale: 7,
            trackFile: "assets/tracks/XACTO.wav",
            spotifyEmbed: "https://open.spotify.com/embed/track/2Y27PzKILnHQpRkeoEqsaA?utm_source=generator&si=49119a68ce674d96"
        },
        {
            number: 8,
            title: "You're Not Really From Manchester",
            state: "won",
            releaseDate: "OUT JAN 17",
            lyricPreview: "You're workin' the stick shift on the M6",
            ameriRockScale: 8,
            trackFile: "assets/tracks/You're Not Really from Manchester.wav"
        },
        {
            number: 9,
            title: "Tax",
            state: "released",  // Pre-save now, fully released August 17
            releaseDate: "OUT AUG 17",
            lyricPreview: "I guess it's a tax of the times, payment to get out of line, didn't mean to leave behind, your prime just wasn't mine",
            ameriRockScale: 10,
            spotifyEmbed: "https://open.spotify.com/embed/track/2Fqm5Bf6eDF6ntjEMsftGO?utm_source=generator&si=5abd38bd80904406"
        },
        {
            number: 10,
            title: "Shattered",
            state: "votable",
            lyricPreview: "I try to run what I don't understand but it never gets through to me",
            ameriRockScale: 9,
            trackFile: "assets/tracks/Shattered.wav"
        },
        {
            number: 11,
            title: "I Think of Calling",
            state: "votable",
            lyricPreview: "Wherever you are I hope you're okay, if you ever come back I hope I have grace",
            ameriRockScale: 2,
            trackFile: "assets/tracks/I Think of Calling.wav"
        },
        {
            number: 12,
            title: "Glass",
            state: "locked",  // Permanently locked (final song)
            lyricPreview: "Try to find a way to get it out, make it better feel less consumed.",
            ameriRockScale: 10
        }
    ],

    // Release Schedule — drives automatic state promotion and voting windows via applySchedule()
    // Each entry: songNumber, releaseAt (ISO with UTC offset), votingEnd, releaseLabel
    releaseSchedule: [
        {
            songNumber: 3,                              // Violence
            releaseAt:  "2026-11-17T00:00:00-05:00",   // Nov 17 midnight EST
            votingEnd:  "2026-12-01T00:00:00-05:00",   // Dec 1 midnight EST
            releaseLabel: "OUT NOV 17"
        },
        {
            songNumber: 6,                              // Straight Talk
            releaseAt:  "2026-12-17T00:00:00-05:00",   // Dec 17 midnight EST
            votingEnd:  "2027-01-01T00:00:00-05:00",   // Jan 1 midnight EST
            releaseLabel: "OUT DEC 17"
        }
    ],

    // Display Options
    display: {
        showVoteCounts: true,        // Show real-time vote counts
        allowMultipleVotes: true,    // Allow users to vote multiple times (uses localStorage to track)
        showCountdown: true          // Show countdown to next voting period/release
    }
};

// ============================================
// INSTRUCTIONS FOR UPDATING BETWEEN PERIODS
// ============================================
/*
1. After each voting period ends:
   - Change the winning song's state from "votable" to "released"
   - Update votingPeriod.start to the new period start date
   - Update votingPeriod.end to the new period end date
   - Update votingPeriod.nextRelease to the next release date

2. Example for July voting period (after Go Go Go is released):
   votingPeriod: {
       start: "2026-07-17T00:00:00-04:00",
       end: "2026-07-31T23:59:59-04:00",
       nextRelease: "2026-08-17T00:00:00-04:00"
   }

3. To add lyric previews:
   - Replace "Add your lyric preview here..." with actual lyrics
   - Keep them short (1-2 lines max for best display)

4. Firebase Setup:
   - Create a free Firebase project at https://console.firebase.google.com
   - Enable Realtime Database
   - Copy your config values into the firebase object above
   - Set database rules to allow read/write (see FIREBASE-SETUP.md)
*/

// Made with Bob
