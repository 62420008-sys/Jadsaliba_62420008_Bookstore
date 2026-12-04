# Phase 1 completion instructions

1. Extract the ZIP. Open the `brown-bookstore` folder in VS Code (the one containing package.json). Install Node.js 22 LTS or newer compatible version and Git if missing.
2. In the VS Code terminal run `npm install`, then `npm run screenshots`. This builds the React application and downloads Playwright Chromium, runs smoke checks, and creates eight screenshots. Check the screenshots and cover results. Run `npm run dev` for manual review. Stop it with Ctrl+C.
3. Review the report PDF and complete the contribution statement truthfully. Add your repository and deployment links to README after they exist. The report PDF may be submitted separately; the repository includes documentation.
4. Create a new empty public repository named `Jadsaliba_62420008_Bookstore` at https://github.com/new (do not initialize README). In the terminal use:

```bash
git status
git log --oneline
git add .
git commit -m "Verify application and add UI screenshots"
git remote add origin https://github.com/YOUR_USERNAME/Jadsaliba_62420008_Bookstore.git
git push -u origin main
```

Run the commit only after reviewing and generating the actual screenshots. If Git asks for identity, configure your own `git config user.name` and `git config user.email`. If `.git` was omitted by your extraction software, restore it from the ZIP before pushing.

5. Sign in at https://vercel.com/ with GitHub, choose New Project, import your repository and deploy. The included `vercel.json` sets build and output defaults. Test the public URL on desktop and mobile. Add the URL to README and commit/push this real documentation change.
6. Submit the report PDF and GitHub link on Google Classroom, and the completed contribution statement as instructed. Keep the live URL in the repository. Verify the course allows your use of AI-assisted code; do not claim generated work or commits as solely your own.
