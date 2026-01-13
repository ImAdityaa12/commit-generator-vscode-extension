# Gemini Commit Message Generator

A VS Code extension that generates intelligent commit messages using Google's Gemini AI.

## Features

- Analyzes your staged git changes
- Generates meaningful commit messages using Gemini AI
- Supports multiple commit styles (Conventional, Simple, Detailed)
- Automatically populates the Source Control commit input

## Requirements

- VS Code 1.85.0 or higher
- A Google Gemini API key (get one at https://aistudio.google.com/apikey)
- Git repository

## Setup

1. Install the extension
2. Open VS Code Settings (Ctrl+,)
3. Search for "Gemini Commit"
4. Enter your Gemini API key

## Usage

1. Stage your changes in Git
2. Open Command Palette (Ctrl+Shift+P)
3. Run "Generate Commit Message with Gemini"
4. The generated message appears in the Source Control commit input

## Configuration

| Setting | Description | Default |
|---------|-------------|---------|
| `geminiCommit.apiKey` | Your Google Gemini API Key | "" |
| `geminiCommit.commitStyle` | Style of commit messages | "conventional" |

### Commit Styles

- **conventional**: Uses Conventional Commits format (feat, fix, docs, etc.)
- **simple**: Brief one-line description
- **detailed**: Subject line with detailed body

## Getting a Gemini API Key

1. Go to https://aistudio.google.com/apikey
2. Sign in with your Google account
3. Click "Create API Key"
4. Copy the key and paste it in VS Code settings
