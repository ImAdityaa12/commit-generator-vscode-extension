# How to Integrate This Extension in VS Code

## Prerequisites

- Node.js (v18 or higher)
- npm
- VS Code
- Git

## Step 1: Get a Gemini API Key

1. Go to https://aistudio.google.com/apikey
2. Sign in with your Google account
3. Click "Create API Key"
4. Copy and save the key securely

## Step 2: Install Dependencies

Open terminal in the `gemini-commit-message` folder:

```bash
cd gemini-commit-message
npm install
```

## Step 3: Compile the Extension

```bash
npm run compile
```

## Step 4: Test the Extension (Development Mode)

1. Open the `gemini-commit-message` folder in VS Code
2. Press `F5` to launch Extension Development Host
3. A new VS Code window opens with the extension loaded
4. Configure your API key in Settings > Gemini Commit > Api Key
5. Open a Git repository, stage some changes
6. Press `Ctrl+Shift+P` and run "Generate Commit Message with Gemini"

## Step 5: Package the Extension (For Permanent Installation)

### Install vsce (VS Code Extension Manager)

```bash
npm install -g @vscode/vsce
```

### Package the Extension

```bash
vsce package
```

This creates a `.vsix` file (e.g., `gemini-commit-message-1.0.0.vsix`)

## Step 6: Install the Extension Permanently

### Option A: Via Command Line

```bash
code --install-extension gemini-commit-message-1.0.0.vsix
```

### Option B: Via VS Code UI

1. Open VS Code
2. Go to Extensions view (Ctrl+Shift+X)
3. Click the `...` menu (top-right of Extensions panel)
4. Select "Install from VSIX..."
5. Browse to and select the `.vsix` file

## Step 7: Configure the Extension

1. Open VS Code Settings (Ctrl+,)
2. Search for "Gemini Commit"
3. Enter your Gemini API Key
4. Choose your preferred commit style

## Usage

1. Make changes to your code
2. Stage changes (`git add .` or use Source Control panel)
3. Press `Ctrl+Shift+P`
4. Type "Generate Commit Message with Gemini"
5. The commit message appears in the Source Control input box
6. Review and commit!

## Troubleshooting

### "Gemini API key not configured"
- Go to Settings and add your API key

### "No staged changes found"
- Stage your changes first using `git add` or the Source Control panel

### "Git extension not found"
- Ensure VS Code's built-in Git extension is enabled

### API errors
- Verify your API key is correct
- Check your internet connection
- Ensure you haven't exceeded API rate limits
