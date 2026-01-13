import * as vscode from 'vscode';
import { GoogleGenerativeAI } from '@google/generative-ai';

let genAI: GoogleGenerativeAI | null = null;

export function activate(context: vscode.ExtensionContext) {
    console.log('Gemini Commit Message Generator is now active!');

    const disposable = vscode.commands.registerCommand('gemini-commit.generateMessage', async () => {
        await generateCommitMessage();
    });

    context.subscriptions.push(disposable);
}

async function generateCommitMessage() {
    const config = vscode.workspace.getConfiguration('geminiCommit');
    const apiKey = config.get<string>('apiKey');
    const commitStyle = config.get<string>('commitStyle') || 'conventional';

    if (!apiKey) {
        const setKey = await vscode.window.showErrorMessage(
            'Gemini API key not configured. Would you like to set it now?',
            'Set API Key'
        );
        if (setKey) {
            await vscode.commands.executeCommand('workbench.action.openSettings', 'geminiCommit.apiKey');
        }
        return;
    }

    // Initialize Gemini AI
    if (!genAI) {
        genAI = new GoogleGenerativeAI(apiKey);
    }

    // Get git diff
    const diff = await getGitDiff();
    if (!diff) {
        vscode.window.showWarningMessage('No staged changes found. Stage your changes first.');
        return;
    }

    try {
        await vscode.window.withProgress({
            location: vscode.ProgressLocation.Notification,
            title: 'Generating commit message...',
            cancellable: false
        }, async () => {
            const commitMessage = await callGeminiAPI(diff, commitStyle);
            if (commitMessage) {
                await setCommitMessage(commitMessage);
            }
        });
    } catch (error) {
        vscode.window.showErrorMessage(`Failed to generate commit message: ${error}`);
    }
}

async function getGitDiff(): Promise<string | null> {
    const gitExtension = vscode.extensions.getExtension('vscode.git')?.exports;
    if (!gitExtension) {
        vscode.window.showErrorMessage('Git extension not found');
        return null;
    }

    const api = gitExtension.getAPI(1);
    const repo = api.repositories[0];
    
    if (!repo) {
        vscode.window.showErrorMessage('No Git repository found');
        return null;
    }

    // Get staged diff
    const diff = await repo.diff(true);
    
    if (!diff || diff.trim() === '') {
        // Try unstaged diff if no staged changes
        const unstagedDiff = await repo.diff(false);
        return unstagedDiff || null;
    }
    
    return diff;
}


async function callGeminiAPI(diff: string, style: string): Promise<string | null> {
    const config = vscode.workspace.getConfiguration('geminiCommit');
    const apiKey = config.get<string>('apiKey');
    
    if (!apiKey) return null;

    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

    const styleInstructions = getStyleInstructions(style);
    
    const prompt = `You are a commit message generator. Analyze the following git diff and generate a concise, meaningful commit message.

${styleInstructions}

Rules:
- Be specific about what changed
- Keep the subject line under 72 characters
- Focus on the "what" and "why", not the "how"
- Do not include any explanation, just the commit message

Git Diff:
\`\`\`
${diff.substring(0, 8000)}
\`\`\`

Generate the commit message:`;

    const result = await model.generateContent(prompt);
    const response = result.response;
    const text = response.text();
    
    return text.trim();
}

function getStyleInstructions(style: string): string {
    switch (style) {
        case 'conventional':
            return `Use Conventional Commits format:
<type>(<scope>): <subject>

Types: feat, fix, docs, style, refactor, test, chore
Example: feat(auth): add login functionality`;
        
        case 'detailed':
            return `Use detailed format with subject and body:
<subject line>

<detailed body explaining the changes>`;
        
        case 'simple':
        default:
            return `Use simple format: A brief one-line description of the changes.`;
    }
}

async function setCommitMessage(message: string) {
    const gitExtension = vscode.extensions.getExtension('vscode.git')?.exports;
    if (!gitExtension) return;

    const api = gitExtension.getAPI(1);
    const repo = api.repositories[0];
    
    if (repo) {
        repo.inputBox.value = message;
        vscode.window.showInformationMessage('Commit message generated! Check the Source Control panel.');
    }
}

export function deactivate() {}
