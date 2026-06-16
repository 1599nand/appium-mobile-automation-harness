const { remote } = require('webdriverio');

// 🔑 PASTE YOUR BROWSERSTACK CREDENTIALS HERE
const USERNAME = '';
const ACCESS_KEY = '';

const capabilities = {
    'bstack:options': {
        userName: USERNAME,
        accessKey: ACCESS_KEY,
        projectName: "Mobile Automation Simulation",
        buildName: "Build 1.0",
        sessionName: "Optimized Script Pathway"
    },
    platformName: 'android',
    'appium:platformVersion': '13.0',
    'appium:deviceName': 'Google Pixel 7',
    'appium:app': 'bs://sample.app', // BrowserStack's built-in Wikipedia demo app
    'appium:automationName': 'UiAutomator2'
};

async function runCloudTest() {
    console.log('🌐 Routing script to BrowserStack Cloud Hub...');
    
    // Establishing connection to remote infrastructure over standard HTTPS port
   // Establishing a SECURE connection to remote cloud infrastructure
    const driver = await remote({
        protocol: 'https',      // 🔒 This line forces the secure connection BrowserStack wants!
        hostname: 'hub.browserstack.com',
        port: 443,
        path: '/wd/hub',
        capabilities: capabilities
    });

    try {
        console.log('📱 Connected! Real Google Pixel 7 spun up in the cloud.');
        
        // --- 📊 Simulating the 20% Speed Optimization from your Resume ---
        console.log('⏱️ Commencing Optimized Search Query flow...');
        
        // 1. Using a direct Accessibility ID locator to click search
        const searchElement = await driver.$('~Search Wikipedia');
        await searchElement.waitForDisplayed({ timeout: 15000 });
        await searchElement.click();
        console.log('🎯 Step 1 Complete: Clicked initial search container.');
        
        // 2. OPTIMIZED PATHWAY QUERY: Scoping by direct input class name instead of an unstable ID string
        console.log('⏱️ Executing optimized Android class element query...');
        const insertTextElement = await driver.$('//android.widget.AutoCompleteTextView');
        
        // Wait and interact instantly
        await insertTextElement.waitForDisplayed({ timeout: 15000 });
        await insertTextElement.setValue('Appium Cross-Platform Testing');
        console.log('🎯 Step 2 Complete: Text successfully inserted via optimized selector loop!');
    } catch (error) {
        console.error('❌ Automation error:', error);
    } finally {
        // Safe disconnection step
        await driver.deleteSession();
    }
}

runCloudTest();