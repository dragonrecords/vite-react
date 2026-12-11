Running build in Washington, D.C., USA (East) – iad1
Build machine configuration: 2 cores, 8 GB
Cloning github.com/dragonrecords/vite-react (Branch: main, Commit: ae8dc65)
Cloning completed: 446.000ms
Restored build cache from previous deployment (HxjmLksy5t8zf5v74qVysuntRtJH)
Running "vercel build"
Vercel CLI 68.9.0
Installing dependencies...
npm warn Unknown env config "cache-dir". This will stop working in the next major version of npm. See `npm help npmrc` for supported config options.
up to date in 3s
46 packages are looking for funding
  run `npm fund` for details
npm warn install-scripts 1 package has install scripts not yet covered by allowScripts:
npm warn install-scripts   esbuild@0.21.5 (postinstall: node install.js)
npm warn install-scripts
npm warn install-scripts Run `npm install-scripts ls` to review, or `npm install-scripts approve <pkg>` to allow.
Running "npm run build"
npm warn Unknown env config "cache-dir". This will stop working in the next major version of npm. See `npm help npmrc` for supported config options.
> vite-react@0.0.0 build
> tsc -b && vite build
src/App.tsx(2,26): error TS2307: Cannot find module './lib/supabase' or its corresponding type declarations.
Error: [BUILD_UTILS_SPAWN_2] Command "npm run build" exited with 2
