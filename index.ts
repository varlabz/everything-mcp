#!/usr/bin/env node

// Parse command line arguments first
const args = process.argv.slice(2);
const scriptName = args[0] || 'stdio';

// Parse tool enable/disable flags
const toolFlags = {
    echo: args.includes('--echo'),
    add: args.includes('--add'),
    longRunningOperation: args.includes('--long-running'),
    printEnv: args.includes('--print-env'),
    sampleLLM: args.includes('--sample-llm'),
    getTinyImage: args.includes('--tiny-image'),
    annotatedMessage: args.includes('--annotated'),
    getResourceReference: args.includes('--resource-ref'),
    elicitation: args.includes('--elicitation'),
    getResourceLinks: args.includes('--resource-links'),
    structuredContent: args.includes('--structured'),
    listRoots: args.includes('--list-roots'),
};

// If no tool flags are specified, enable all tools
const enableAllTools = !Object.values(toolFlags).some(flag => flag);

async function run() {
    try {
        // Set global tool configuration
        (global as any).mcpToolConfig = enableAllTools ? null : toolFlags;
        
        // Dynamically import only the requested module to prevent all modules from initializing
        switch (scriptName) {
            case 'stdio':
                // Import and run the default server
                await import('./stdio.js');
                break;
            case 'sse':
                // Import and run the SSE server
                await import('./sse.js');
                break;
            case 'streamableHttp':
                // Import and run the streamable HTTP server
                await import('./streamableHttp.js');
                break;
            default:
                console.error(`Unknown script: ${scriptName}`);
                console.log('Available scripts:');
                console.log('- stdio');
                console.log('- sse');
                console.log('- streamableHttp');
                console.log('\nTool flags (optional):');
                console.log('--echo              Enable echo tool');
                console.log('--add               Enable add tool');
                console.log('--long-running      Enable longRunningOperation tool');
                console.log('--print-env         Enable printEnv tool');
                console.log('--sample-llm        Enable sampleLLM tool');
                console.log('--tiny-image        Enable getTinyImage tool');
                console.log('--annotated         Enable annotatedMessage tool');
                console.log('--resource-ref      Enable getResourceReference tool');
                console.log('--elicitation       Enable elicitation tool');
                console.log('--resource-links    Enable getResourceLinks tool');
                console.log('--structured        Enable structuredContent tool');
                console.log('--list-roots        Enable listRoots tool');
                console.log('\nIf no tool flags are specified, all tools are enabled.');
                process.exit(1);
        }
    } catch (error) {
        console.error('Error running script:', error);
        process.exit(1);
    }
}

run();
