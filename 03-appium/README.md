# Section 3: Mobile automation (Appium 2, Java, TestNG, Maven)

App: Sauce Labs My Demo App (React Native), Android APK v1.3.0 build 244.

## Setup

1. Download the APK into `apps/`:
   https://github.com/saucelabs/my-demo-app-rn/releases/download/v1.3.0/Android-MyDemoAppRN.1.3.0.build-244.apk
2. Start the Android emulator.
3. Start Appium 2 with the UiAutomator2 driver on port 4723.

## Run

```
mvn clean test
```

Failures save a screenshot and page source in `target/evidence/`.

## Design

- Page Object Model: one class per screen, shared actions in `BasePage`.
- Accessibility id locators, taken from the app's source. No XPath and no `Thread.sleep`.
- Test data is in `src/test/resources/config.properties`.
