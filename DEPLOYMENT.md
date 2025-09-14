# Deployment Guide

This guide explains how to deploy the Animated Search Box UI to various hosting platforms.

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Git (for version control)

## Local Development

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start development server:**
   ```bash
   npm start
   ```

3. **Build for production:**
   ```bash
   npm run build
   ```

4. **Test production build locally:**
   ```bash
   npm run serve
   ```

## Deployment Options

### 1. Netlify (Recommended)

#### Option A: Drag and Drop
1. Run `npm run build`
2. Go to [netlify.com](https://netlify.com)
3. Drag the `build` folder to the deploy area
4. Your site will be live instantly!

#### Option B: Git Integration
1. Push your code to GitHub
2. Connect your GitHub repository to Netlify
3. Set build command: `npm run build`
4. Set publish directory: `build`
5. Deploy automatically on every push

#### Option C: Netlify CLI
1. Install Netlify CLI: `npm install -g netlify-cli`
2. Login: `netlify login`
3. Deploy: `netlify deploy --prod --dir=build`

### 2. Vercel

1. Install Vercel CLI: `npm install -g vercel`
2. Run `vercel` in the project directory
3. Follow the prompts

### 3. GitHub Pages

1. Install gh-pages: `npm install --save-dev gh-pages`
2. Add to package.json scripts:
   ```json
   "predeploy": "npm run build",
   "deploy": "gh-pages -d build"
   ```
3. Run: `npm run deploy`

### 4. Firebase Hosting

1. Install Firebase CLI: `npm install -g firebase-tools`
2. Initialize: `firebase init hosting`
3. Set public directory to `build`
4. Deploy: `firebase deploy`

## Environment Variables

No environment variables are required for this project.

## Build Configuration

The project includes a `netlify.toml` file with optimal settings:

```toml
[build]
  publish = "build"
  command = "npm run build"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200

[build.environment]
  NODE_VERSION = "18"
```

## Performance Optimization

The build process automatically:
- Minifies CSS and JavaScript
- Optimizes images
- Creates gzipped versions
- Generates source maps for debugging

## Troubleshooting

### Build Failures
- Ensure all dependencies are installed: `npm install`
- Check for TypeScript/ESLint errors
- Verify all imports are correct

### Deployment Issues
- Check that the build directory exists
- Verify the build command is correct
- Ensure all static assets are included

### Performance Issues
- Use browser dev tools to identify bottlenecks
- Consider code splitting for larger applications
- Optimize images and assets

## Monitoring

After deployment, monitor:
- Page load times
- User interactions
- Error rates
- Mobile responsiveness

## Security

- No sensitive data is exposed
- All dependencies are from trusted sources
- No server-side code to secure

## Support

For deployment issues:
1. Check the hosting platform's documentation
2. Review build logs for errors
3. Test locally before deploying
4. Verify all files are included in build
