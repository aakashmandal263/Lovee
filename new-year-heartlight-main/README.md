# LOVEGURU: how to run it (Windows)

1. Install Node.js LTS from nodejs.org and VS Code from code.visualstudio.com.
2. Extract the ZIP, then in VS Code: File > Open Folder, then Terminal > New Terminal.
3. Run `npm.cmd install`, then `npm.cmd run dev`, and open the localhost link it prints.

## Make it yours: `src/lib/personal.ts`
- Names, messages, questions, letter: edit the text between quotes, then save.
- Photos: put files in `public/images/`, set `src: "/images/photo1.jpg"`.
- Song: put the MP3 in `public/audio/`, set `src: "/audio/song.mp3"`.
- Answers: make a form at formspree.io and paste its link into `submitUrl`. Send a test.

## Preview midnight
Add `?preview` to the finale address: `http://localhost:PORT/finale?preview` (works only while developing).
The lock is a screen lock, not real security: a technical person could read the message early.

## Publish
Push the folder to GitHub, import it at vercel.com or netlify.com, and deploy.
After any edit, push again. Anyone with the link can open the site.
