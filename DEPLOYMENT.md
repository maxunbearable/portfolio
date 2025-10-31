# Deployment Guide

## GitHub Pages Deployment

This portfolio is configured for automatic deployment to GitHub Pages.

### Prerequisites

1. GitHub repository: `https://github.com/maxunbearable/portfolio`
2. GitHub Pages enabled in repository settings

### Automatic Deployment (GitHub Actions)

The project uses GitHub Actions for CI/CD. Every push to the `main` branch will:

1. Run all unit tests
2. Build the production bundle
3. Deploy to GitHub Pages

**Workflow file**: `.github/workflows/deploy.yml`

### Manual Deployment

You can also deploy manually using the command:

```bash
npm run deploy
```

This will:
1. Build the production bundle (`npm run build`)
2. Deploy to the `gh-pages` branch using `gh-pages` package

### First Time Setup

1. **Create GitHub repository**:
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/maxunbearable/portfolio.git
git push -u origin main
```

2. **Enable GitHub Pages**:
   - Go to repository Settings > Pages
   - Source: Deploy from a branch
   - Branch: `gh-pages` / `root`
   - Save

3. **Configure GitHub Actions**:
   - Go to Settings > Actions > General
   - Workflow permissions: Read and write permissions
   - Save

### Access Your Portfolio

After deployment, your portfolio will be available at:
**https://maxunbearable.github.io/portfolio**

### Deployment Status

Check deployment status in:
- GitHub Actions tab in your repository
- Settings > Pages (shows last deployment)

### Troubleshooting

**Build fails:**
- Check GitHub Actions logs
- Ensure all tests pass locally: `npm test`
- Verify build works: `npm run build`

**404 Error:**
- Verify `homepage` in `package.json` matches your repo name
- Check GitHub Pages settings (correct branch selected)
- Wait a few minutes after first deployment

**Tests fail:**
- Run tests locally: `npm test`
- Fix any failing tests before pushing

### Local Testing

Before deploying, test locally:

```bash
# Run tests
npm test

# Build production
npm run build

# Serve production build locally
npx serve -s build
```

### Environment Variables

For production, you can add environment variables in:
- GitHub repository Settings > Secrets and variables > Actions

Then reference them in the workflow file.

### Custom Domain (Optional)

To use a custom domain:

1. Add a `CNAME` file in `/public` with your domain
2. Configure DNS settings with your domain provider
3. Enable HTTPS in GitHub Pages settings

## Development Workflow

```bash
# Development
npm start

# Run tests
npm test

# Build
npm run build

# Deploy
npm run deploy
```

---

**Note**: The first deployment may take 5-10 minutes to become active. Subsequent deployments are faster.

