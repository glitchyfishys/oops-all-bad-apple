setInterval(() => {
    Array.from(document.getElementsByTagName('*')).forEach(v => {
        if (v.tagName == "IMG") {
            if (v.src != "https://raw.githubusercontent.com/glitchyfishys/oops-all-bad-apple/main/bad_apple.gif")
                v.src = "https://raw.githubusercontent.com/glitchyfishys/oops-all-bad-apple/main/bad_apple.gif";
            if (v.srcset != "") v.srcset = "";
        }
        if (v.tagName == "VIDEO") {
            if (v.src != "https://raw.githubusercontent.com/glitchyfishys/oops-all-bad-apple/main/bad_apple.mp4")
                v.src = "https://raw.githubusercontent.com/glitchyfishys/oops-all-bad-apple/main/bad_apple.mp4";
            if (v.srcset != "https://raw.githubusercontent.com/glitchyfishys/oops-all-bad-apple/main/bad_apple.mp4")
                v.srcset = "https://raw.githubusercontent.com/glitchyfishys/oops-all-bad-apple/main/bad_apple.mp4";
            if (v.poster != "https://raw.githubusercontent.com/glitchyfishys/oops-all-bad-apple/main/bad_apple.mp4")
                v.poster = "https://raw.githubusercontent.com/glitchyfishys/oops-all-bad-apple/main/bad_apple.mp4";
        }
        if (v.style.backgroundImage != "" && v.style.backgroundImage != "url(https://raw.githubusercontent.com/glitchyfishys/oops-all-bad-apple/main/bad_apple.gif)")
            v.style.backgroundImage = "url(https://raw.githubusercontent.com/glitchyfishys/oops-all-bad-apple/main/bad_apple.gif)";
    })

}, 2500);

// Array.from(document.getElementsByTagName('*')).forEach(v => {
//     if (v.tagName == "IMG") {
//         v.muted = true;
//         v.autoplay = true;
//         v.preload = false;
//         v.src = "https://raw.githubusercontent.com/glitchyfishys/oops-all-bad-apple/main/bad_apple.mp4";
//         v.srcset = "https://raw.githubusercontent.com/glitchyfishys/oops-all-bad-apple/main/bad_apple.mp4";
//         v.poster = "https://raw.githubusercontent.com/glitchyfishys/oops-all-bad-apple/main/bad_apple.mp4";
//         v.outerHTML = v.outerHTML.replace("<img", "<video");
//     }
//     if (v.tagName == "VIDEO") {
//         if (v.src != "https://raw.githubusercontent.com/glitchyfishys/oops-all-bad-apple/main/bad_apple.mp4")
//             v.src = "https://raw.githubusercontent.com/glitchyfishys/oops-all-bad-apple/main/bad_apple.mp4";
//         if (v.srcset != "https://raw.githubusercontent.com/glitchyfishys/oops-all-bad-apple/main/bad_apple.mp4")
//             v.srcset = "https://raw.githubusercontent.com/glitchyfishys/oops-all-bad-apple/main/bad_apple.mp4";
//         if (v.poster != "https://raw.githubusercontent.com/glitchyfishys/oops-all-bad-apple/main/bad_apple.mp4")
//             v.poster = "https://raw.githubusercontent.com/glitchyfishys/oops-all-bad-apple/main/bad_apple.mp4";
//
//         if (v.autoplay) {
//             v.play();
//             v.autoplay = false;
//         }
//
//     }
//
// })

// setInterval(() => {
//     Array.from(document.getElementsByTagName('*')).forEach(v => {
//         try { // try replace it with the video
//             if (v.tagName == "IMG") {
//                 v.muted = true;
//                 v.autoplay = true;
//                 v.loop = true;
//                 v.src = "https://raw.githubusercontent.com/glitchyfishys/oops-all-bad-apple/main/bad_apple.mp4";
//                 v.srcset = "";
//                 v.poster = "https://raw.githubusercontent.com/glitchyfishys/oops-all-bad-apple/main/bad_apple.mp4";
//                 v.outerHTML = v.outerHTML.replace("<img", "<video");
//             }
//         } catch {
//             if (v.src != "https://raw.githubusercontent.com/glitchyfishys/oops-all-bad-apple/main/bad_apple.gif")
//                 v.src = "https://raw.githubusercontent.com/glitchyfishys/oops-all-bad-apple/main/bad_apple.gif";
//             if (v.srcset != "https://raw.githubusercontent.com/glitchyfishys/oops-all-bad-apple/main/bad_apple.gif")
//                 v.srcset = "https://raw.githubusercontent.com/glitchyfishys/oops-all-bad-apple/main/bad_apple.gif";
//         }
//
//
//
//         if (v.tagName == "VIDEO") {
//             if (v.autoplay && v.src == "https://raw.githubusercontent.com/glitchyfishys/oops-all-bad-apple/main/bad_apple.mp4") {
//                 v.play();
//                 v.autoplay = false;
//             }
//             if (v.src != "https://raw.githubusercontent.com/glitchyfishys/oops-all-bad-apple/main/bad_apple.mp4")
//                 v.src = "https://raw.githubusercontent.com/glitchyfishys/oops-all-bad-apple/main/bad_apple.mp4";
//             if (v.srcset != "https://raw.githubusercontent.com/glitchyfishys/oops-all-bad-apple/main/bad_apple.mp4")
//                 v.srcset = "https://raw.githubusercontent.com/glitchyfishys/oops-all-bad-apple/main/bad_apple.mp4";
//             if (v.poster != "https://raw.githubusercontent.com/glitchyfishys/oops-all-bad-apple/main/bad_apple.mp4")
//                 v.poster = "https://raw.githubusercontent.com/glitchyfishys/oops-all-bad-apple/main/bad_apple.mp4";
//         }
//         if (v.style.backgroundImage != "" && v.style.backgroundImage != "url(https://raw.githubusercontent.com/glitchyfishys/oops-all-bad-apple/main/bad_apple.gif)") {
//             v.style.backgroundImage = "url(https://raw.githubusercontent.com/glitchyfishys/oops-all-bad-apple/main/bad_apple.gif)";
//             v.style.backgroundSize = "cover";
//         }
//
//     })
// }, 2500);



// old test one

// setInterval(() => {
//     Array.from(document.getElementsByTagName('*')).forEach(v => {
//         if (v.tagName == "IMG") {
//             if (v.src != "https://raw.githubusercontent.com/glitchyfishys/oops-all-bad-apple/main/bad_apple.gif")
//                 v.src = "https://raw.githubusercontent.com/glitchyfishys/oops-all-bad-apple/main/bad_apple.gif";
//             if (v.srcset != "https://raw.githubusercontent.com/glitchyfishys/oops-all-bad-apple/main/bad_apple.gif")
//                 v.srcset = "https://raw.githubusercontent.com/glitchyfishys/oops-all-bad-apple/main/bad_apple.gif";
//         }
//         if (v.tagName == "VIDEO") {
//             if (v.src != "https://raw.githubusercontent.com/glitchyfishys/oops-all-bad-apple/main/bad_apple.mp4")
//                 v.src = "https://raw.githubusercontent.com/glitchyfishys/oops-all-bad-apple/main/bad_apple.mp4";
//             if (v.srcset != "https://raw.githubusercontent.com/glitchyfishys/oops-all-bad-apple/main/bad_apple.mp4")
//                 v.srcset = "https://raw.githubusercontent.com/glitchyfishys/oops-all-bad-apple/main/bad_apple.mp4";
//             if (v.poster != "https://raw.githubusercontent.com/glitchyfishys/oops-all-bad-apple/main/bad_apple.mp4")
//                 v.poster = "https://raw.githubusercontent.com/glitchyfishys/oops-all-bad-apple/main/bad_apple.mp4";
//         }
//         if (v.style.backgroundImage != "" && v.style.backgroundImage != "url(https://raw.githubusercontent.com/glitchyfishys/oops-all-bad-apple/main/bad_apple.gif)")
//             v.style.backgroundImage = "url(https://raw.githubusercontent.com/glitchyfishys/oops-all-bad-apple/main/bad_apple.gif)";
//     })
//
// }, 2500);



// makes all backgroundImages bad apple

// setInterval(() => {
//     Array.from(document.getElementsByTagName('*')).forEach(v => {
//         if (v.tagName == "IMG") {
//             if (v.src != "https://raw.githubusercontent.com/glitchyfishys/oops-all-bad-apple/main/bad_apple.gif")
//                 v.src = "https://raw.githubusercontent.com/glitchyfishys/oops-all-bad-apple/main/bad_apple.gif";
//             if (v.srcset != "https://raw.githubusercontent.com/glitchyfishys/oops-all-bad-apple/main/bad_apple.gif")
//                 v.srcset = "https://raw.githubusercontent.com/glitchyfishys/oops-all-bad-apple/main/bad_apple.gif";
//         }
//         if (v.tagName == "VIDEO") {
//             if (v.src != "https://raw.githubusercontent.com/glitchyfishys/oops-all-bad-apple/main/bad_apple.mp4")
//                 v.src = "https://raw.githubusercontent.com/glitchyfishys/oops-all-bad-apple/main/bad_apple.mp4";
//             if (v.srcset != "https://raw.githubusercontent.com/glitchyfishys/oops-all-bad-apple/main/bad_apple.mp4")
//                 v.srcset = "https://raw.githubusercontent.com/glitchyfishys/oops-all-bad-apple/main/bad_apple.mp4";
//             if (v.poster != "https://raw.githubusercontent.com/glitchyfishys/oops-all-bad-apple/main/bad_apple.mp4")
//                 v.poster = "https://raw.githubusercontent.com/glitchyfishys/oops-all-bad-apple/main/bad_apple.mp4";
//         }
//         if (v.style.backgroundImage != "url(https://raw.githubusercontent.com/glitchyfishys/oops-all-bad-apple/main/bad_apple.gif)")
//             v.style.backgroundImage = "url(https://raw.githubusercontent.com/glitchyfishys/oops-all-bad-apple/main/bad_apple.gif)";
//     })
//
// }, 2500);
