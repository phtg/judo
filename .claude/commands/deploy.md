# Deploy to Vercel

Build the app and deploy it to Vercel.

## Steps

1. Run `npm run build`. If it fails, stop and report the errors — do not deploy a broken build.

2. Check whether the Vercel CLI is installed:
   ```
   npx vercel --version
   ```

3. Deploy:
   - First deploy ever: `npx vercel --prod` (follow the prompts to link the project; accept all defaults — framework is Vite, output dir is `dist`).
   - Subsequent deploys: `npx vercel --prod` (project is already linked via `.vercel/project.json`).

4. Report the production URL from the Vercel output.

## Notes

- The build output is in `dist/`. Vercel should auto-detect it as a Vite project.
- If the project isn't linked yet and you're asked to create a new project, name it `judo`.
- Do not commit the `.vercel/` directory — it is already in `.gitignore`.
- After a successful deploy, commit and push any changes that were built (`git push origin main`).
