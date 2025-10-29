# Command Reference

## Nuxt Commands

### Development
```bash
npm run dev                  # Start dev server with HMR
npm run postinstall          # Regenerate .nuxt types (nuxt prepare)
```

### Build & Deploy
```bash
npm run build                # Production build → .output/
npm run generate             # Static site generation → dist/
npm run preview              # Serve production build locally
```

### Type Checking
```bash
npm run typecheck            # TypeScript type checking
```

## Quality Assurance Commands

### Testing
```bash
npx vitest run               # Run test suite
npx vitest run --coverage    # Run tests with coverage report
npx vitest                   # Watch mode for development
```

### Linting
```bash
npx eslint src --ext .ts,.vue    # Lint TypeScript and Vue files
npm run lint:css                 # Lint CSS and Vue styles
npm run lint:css:fix             # Auto-fix CSS lint issues
```

### Token Validation
```bash
npm run validate:tokens          # Validate design token consistency
npm run validate:tokens:fix      # Auto-fix token issues where possible
```

## Git Commands

### Standard Workflow
```bash
git status                     # Check current state
git add .                      # Stage all changes
git commit -m "type: description" # Commit with message
git push                       # Push to remote
git pull                       # Pull from remote
```

### Branch Management
```bash
git branch -a                 # List all branches
git checkout -b new-branch    # Create and switch to branch
git merge feature-branch      # Merge branch
git branch -d old-branch      # Delete branch
```

### History & Inspection
```bash
git log --oneline -10         # Show recent commits
git diff                      # Show unstaged changes
git diff --staged             # Show staged changes
git show HEAD                 # Show latest commit
```

## File System Commands

### Directory Navigation
```bash
pwd                           # Show current directory
ls                            # List directory contents
cd path/to/directory          # Change directory
```

### File Operations
```bash
mkdir -p path/to/directory    # Create directory with parents
touch filename                # Create empty file
cp source destination         # Copy file
mv source destination         # Move/rename file
rm filename                   # Delete file
rm -rf directory              # Delete directory recursively
```

### File Content
```bash
cat filename                  # Display file content
head -n 10 filename           # Show first 10 lines
tail -n 10 filename           # Show last 10 lines
grep pattern filename         # Search for pattern in file
```

## Development Tools

### Node.js
```bash
node                          # Start Node.js REPL
node script.js                # Run Node.js script
npm list                      # List installed packages
npm outdated                  # Check for outdated packages
```

### Package Management
```bash
npm install package           # Install package
npm install -D package        # Install dev dependency
npm uninstall package         # Uninstall package
npm update                    # Update packages
```

## Browser & Network Commands

### Local Development
```bash
curl http://localhost:3000    # Test local endpoint
wget http://example.com       # Download file
```

### Network Debugging
```bash
ping hostname                 # Test connectivity
netstat -an | grep :3000      # Check port usage
```

## AI Agent Commands

### Claude Code
```bash
# Claude Code uses slash commands in the CLI
/component-draft              # Create component draft
/create-component             # Create full component
/speckit.analyze              # Analyze specifications
/speckit.plan                 # Create implementation plan
/speckit.implement            # Implement features
```

### Factory
```bash
# Factory uses speckit commands
speckit.analyze               # Analyze current state
speckit.plan                  # Plan implementation
speckit.specify               # Create specifications
speckit.tasks                 # Generate task list
```

### Cursor
```bash
# Cursor uses rules-based approach
# Rules defined in .cursor/rules/
```

### Gemini
```bash
# Gemini uses TOML configuration
# Commands defined in .gemini/commands/
```

## Validation Commands

### AI Instruction Validation
```bash
npm run validate:ai-instructions           # Run validation (to be added)
npm run validate:ai-instructions:report    # Generate detailed report (to be added)
```

### Complete QA Workflow
```bash
# Run all validation checks
npx vitest run --coverage
npx eslint src --ext .ts,.vue
npm run lint:css
npm run validate:tokens
npm run build
npm run preview
```

## Utility Commands

### Search & Find
```bash
find . -name "*.vue"          # Find all Vue files
grep -r "pattern" src/        # Search recursively in src/
rg "pattern"                  # Search with ripgrep (if installed)
```

### File Processing
```bash
wc -l filename                # Count lines in file
wc -w filename                # Count words in file
sort filename                 # Sort file contents
uniq filename                 # Remove duplicate lines
```

### System Information
```bash
uname -a                      # System information
df -h                         # Disk usage
free -h                       # Memory usage
ps aux | grep node            # Find Node processes
```

## Troubleshooting Commands

### Nuxt Issues
```bash
rm -rf .nuxt                  # Clear Nuxt cache
rm -rf node_modules           # Remove dependencies
npm install                   # Reinstall dependencies
npm run postinstall           # Regenerate types
```

### Port Issues
```bash
lsof -i :3000                 # Check what's using port 3000
kill -9 PID                   # Kill process by ID
```

### Permission Issues
```bash
chmod +x script.sh            # Make script executable
chown user:group file         # Change file ownership
```

## Performance Commands

### Build Analysis
```bash
npm run build --analyze       # Analyze bundle size (if configured)
```

### Runtime Performance
```bash
node --inspect script.js      # Debug Node.js script
npm run dev --inspect         # Debug Nuxt dev server
```

## Security Commands

### Dependency Security
```bash
npm audit                     # Check for security vulnerabilities
npm audit fix                 # Fix security issues
```

### Environment Security
```bash
env | grep -i secret          # Check for exposed secrets
```

## Command Templates

### Component Creation Template
```bash
# 1. Create component file
touch src/components/ds/ccmNewComponent.vue

# 2. Create demo page
touch src/pages/demos/ccm-new-component.vue

# 3. Create test file
touch src/tests/components/ds/ccm-new-component.spec.ts

# 4. Run validation
npx eslint src --ext .ts,.vue
npm run lint:css
npx vitest run
```

### Feature Development Template
```bash
# 1. Create feature branch
git checkout -b feature/new-feature

# 2. Implement changes
# ... development work ...

# 3. Run QA checks
npx vitest run --coverage
npx eslint src --ext .ts,.vue
npm run lint:css
npm run validate:tokens
npm run build

# 4. Commit and push
git add .
git commit -m "feat: add new feature"
git push origin feature/new-feature
```

## Command Aliases (Optional)

Add these to your shell configuration for convenience:

```bash
# Nuxt aliases
alias dev='npm run dev'
alias build='npm run build'
alias test='npx vitest run'

# QA aliases
alias qa='npx vitest run --coverage && npx eslint src --ext .ts,.vue && npm run lint:css && npm run validate:tokens'
alias lint='npx eslint src --ext .ts,.vue && npm run lint:css'

# Git aliases
alias gs='git status'
alias ga='git add .'
alias gc='git commit -m'
alias gp='git push'
```
