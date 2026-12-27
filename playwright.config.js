import { defineConfig } from '@playwright/test';

const port = process.env.PORT || 8765;

export default defineConfig({
    testDir: './tests', testMatch: '**/*.spec.js',
    fullyParallel: false, workers: 1, timeout: 20000,
    use: {
        baseURL: `http://127.0.0.1:${port}`,
        viewport: { width: 1280, height: 800 },
        reducedMotion: 'reduce',
        launchOptions: process.env.PW_CHROMIUM_EXECUTABLE
            ? { executablePath: process.env.PW_CHROMIUM_EXECUTABLE } : {},
        screenshot: 'only-on-failure', trace: 'retain-on-failure'
    },
    webServer: {
        command: `python3 -m http.server ${port} --bind 127.0.0.1 --directory public`,
        url: `http://127.0.0.1:${port}`, reuseExistingServer: !process.env.CI
    }
});
