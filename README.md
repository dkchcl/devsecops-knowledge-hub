# DKC DevSecOps Knowledge Hub

A responsive, Markdown-powered personal knowledge base for DevOps engineers. Built with React, Vite and Tailwind CSS. Includes 191 technical articles and 58 interview questions across 13 tools and subject areas (249 total entries).

## Features

- Topic-wise navigation and dashboard; responsive mobile sidebar.
- Expandable documentation categories, technical articles and separate interview questions, with viewed tracking.
- Clean Overview with tool cards; the three statistics cards appear only on tool and bookmark pages.
- Global search across article titles, descriptions, topic names and section names (Ctrl/Cmd + K).
- Bookmarks, viewed/unread/saved filters, per-topic and total progress.
- Markdown tables, links, lists, fenced code highlighting and copy buttons.
- Dark and light themes. Preferences, bookmarks and viewed topic IDs persist in localStorage.
- Hash-based navigation and relative Vite base so GitHub Pages works under a repository subdirectory.
- GitHub Actions builds and tests PRs, and deploys successful main-branch builds automatically.
- No backend or database required.

## 1. Windows prerequisites

Install Node.js 22 LTS or later and Git for Windows from their official websites. Then open PowerShell or the VS Code terminal:

```powershell
node --version
npm.cmd --version
git --version
```

Extract the ZIP file. Open the included project folder in VS Code, then enter it in PowerShell:

```powershell
cd "C:\Path\To\dkc-devsecops-knowledge-hub"
npm.cmd ci
npm.cmd run dev
```

Open http://localhost:5173 (or the URL printed by Vite). If the PowerShell script execution policy blocks npm.ps1, use npm.cmd as shown; no policy change is necessary.

Production build and preview:

```powershell
npm.cmd test
npm.cmd run build
npm.cmd run preview
```

Open the local preview URL printed in the terminal. Do not open dist/index.html directly via file://; use a web server.

## 2. Project structure

```text
dkc-devsecops-knowledge-hub/
  .github/workflows/deploy.yml     # CI and GitHub Pages deployment
  content/                        # One Markdown file per topic
    terraform.md
    azure.md
    azure-devops.md
    docker.md
    kubernetes.md
    git.md
    monitoring.md
    linux.md
    python.md
    devsecops.md
    projects.md
    behavioral.md
    finops.md
  src/
    App.jsx                       # Dashboard, search and documentation components
    catalog.js                    # Automatic Markdown loading
    content.js                    # Parser, search and progress helpers
    legacy-ids.js                 # Migration for original 58 questions
    syntax.js                     # HCL/KQL syntax grammar and language setup
    main.jsx
    styles.css                    # Tailwind and theme/layout styles
  tests/content.test.js
  index.html
  package.json
  package-lock.json
  postcss.config.js
  tailwind.config.js
  vite.config.js
  README.md
```

## 3. Add or update content

Edit any Markdown file under content/. Follow the three heading levels:

```markdown
# Azure DevOps
A one-line topic description goes here.

## CI/CD Fundamentals

### Continuous Integration and Delivery

Continuous Integration validates changes frequently.
Continuous Delivery automates preparation for release.

### Pipeline Artifacts

An artifact is an output from a pipeline build, such as a ZIP file.
```

- One level-1 heading (#) sets the sidebar topic name.
- Text before the first level-2 heading becomes the topic description.
- Level-2 headings (##) define accordion sections.
- Level-3 headings (###) define expandable subtopics (article titles), with documentation underneath. Questions are also supported; place them in an Interview Questions category.
- A category with text directly beneath its ## heading is also supported. It becomes an expandable overview article.
- Use level-4 headings within an article, or bold labels. Headings inside fenced code are preserved.
- Use triple backticks with a language such as hcl, yaml, bash, powershell or python for highlighted code.
- For a completely new topic, create a new unique file such as content/ansible.md. It is auto-discovered and appears in navigation. Optionally modify src/catalog.js to change topic order or the icons map in App.jsx.
- Progress IDs are derived from the filename, section and article titles; editing those titles may reset tracking. Keep titles stable when updating article text. The original 58 starter question IDs are migrated automatically on the same browser and site origin.
- Do not put credentials, customer data, internal network details, or private company documentation into a public repository.

No React change is required for new Markdown content.

## Upgrade an existing installation

If you have already installed the first edition, back up your own Markdown notes and commit your work before upgrading. Copy the new src/ files and tests into your existing checkout, and merge the updated content/ files with your custom notes. Do not overwrite custom notes without reviewing the changes. Keep your existing Git repository and remote. The same localStorage keys are used, and original starter questions have ID mappings for existing bookmarks and viewed status on the same origin.

## 4. Create your GitHub repository

1. Sign into GitHub.
2. Create a new **public** repository named **dkc-devsecops-knowledge-hub** (do not initialize it with a README, license, or .gitignore if using the commands below).
3. Go to the extracted folder and run:

```powershell
git init
git add .
git commit -m "Initial DKC DevSecOps Knowledge Hub"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/dkc-devsecops-knowledge-hub.git
git push -u origin main
```

Replace YOUR_USERNAME. If Git requests authentication, complete the Git Credential Manager or GitHub CLI sign-in flow. If Git requests an author name/email, configure your own using git config --global user.name and git config --global user.email.

## 5. Enable GitHub Pages and automatic deployment

1. In the GitHub repository, go to **Settings → Pages**.
2. Under **Build and deployment → Source**, select **GitHub Actions**.
3. Go to the **Actions** tab and select **Build and deploy Knowledge Hub**.
4. If the initial run happened before Pages was enabled, re-run the failed run or choose **Run workflow → main**.
5. Wait for the build and deployment jobs to complete successfully.
6. Open the URL shown in the deployment job or Settings → Pages.

Expected address:

```
https://YOUR_USERNAME.github.io/dkc-devsecops-knowledge-hub/
```

The provided .github/workflows/deploy.yml runs tests and a production build on PRs to main; only main-branch push or manual main runs deploy. GitHub Pages settings must be enabled by the repository owner. For production governance, configure required PR reviews and build checks in repository branch protection/rulesets.

## 6. Update website content

```powershell
git switch main
git pull --ff-only
git switch -c content/terraform-notes
# Edit Markdown files in content/
npm.cmd test
git add content/
git commit -m "Add Terraform state management notes"
git push -u origin content/terraform-notes
```

Open a pull request into main and merge after the checks pass. GitHub Actions then deploys the updated website.

## 7. Optional custom domain

To use an existing domain such as docs.infraautomate.store, add it in your repository's Settings → Pages → Custom domain, and configure the corresponding DNS CNAME to YOUR_USERNAME.github.io through your DNS provider. Follow GitHub's domain verification and HTTPS instructions; wait for DNS and certificate provisioning. No custom domain is configured in the starter project.

## 8. Notes and troubleshooting

- **Blank page on GitHub Pages:** confirm the workflow deployed dist/ and the selected source is GitHub Actions. Vite uses base './' and hash routes to support project pages.
- **Search:** searches all supplied Markdown article bodies at build time, regardless of the current topic. Press Escape to close.
- **Bookmarks/progress:** stored locally per browser and website origin; they do not sync between devices, accounts or a local and deployed site. Clearing site data resets them.
- **Copy:** browser clipboard access requires a secure context (HTTPS or localhost). If not available, select the code text and copy manually.
- **Security:** this is a static public knowledge base, not an authenticated/private application. Sample content is educational; adapt examples to your environment before using them.
- **Dependencies:** the included lockfile pins the tested dependencies. Periodically review updates, vulnerability reports and CI compatibility.
- **Customization:** change CSS variables in src/styles.css for theme colors; edit the brand text and dashboard copy in src/App.jsx.

Built for Dinesh Kumar Chauhan's DKC DevSecOps Knowledge Hub.
