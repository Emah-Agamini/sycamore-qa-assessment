package com.sycamore.qa.tests;

import com.sycamore.qa.config.Config;
import io.appium.java_client.android.AndroidDriver;
import io.appium.java_client.android.options.UiAutomator2Options;
import org.openqa.selenium.OutputType;
import org.testng.ITestResult;
import org.testng.annotations.AfterMethod;
import org.testng.annotations.BeforeMethod;
import org.testng.annotations.DataProvider;

import java.io.IOException;
import java.net.URI;
import java.nio.file.Files;
import java.nio.file.Path;
import java.time.Duration;

public abstract class BaseTest {
    protected AndroidDriver driver;

    /** A new session per test, so app data is reset and tests stay independent. */
    @BeforeMethod
    public void startApp() throws Exception {
        UiAutomator2Options options = new UiAutomator2Options()
                .setDeviceName(Config.get("device.name"))
                .setApp(Path.of(Config.get("app.path")).toAbsolutePath().toString())
                .setAppWaitActivity("*")
                .setNewCommandTimeout(Duration.ofSeconds(120));
        driver = new AndroidDriver(URI.create(Config.get("appium.url")).toURL(), options);
    }

    @AfterMethod(alwaysRun = true)
    public void stopApp(ITestResult result) throws IOException {
        if (driver == null) {
            return;
        }
        try {
            if (!result.isSuccess()) {
                saveEvidence(result.getMethod().getMethodName());
            }
        } finally {
            driver.quit();
            driver = null;
        }
    }

    private void saveEvidence(String name) throws IOException {
        Path dir = Files.createDirectories(Path.of("target", "evidence"));
        Files.write(dir.resolve(name + ".png"), driver.getScreenshotAs(OutputType.BYTES));
        Files.writeString(dir.resolve(name + ".xml"), driver.getPageSource());
    }

    @DataProvider(name = "validUser")
    public Object[][] validUser() {
        return new Object[][]{{Config.get("valid.username"), Config.get("valid.password")}};
    }

    @DataProvider(name = "wrongPassword")
    public Object[][] wrongPassword() {
        return new Object[][]{{Config.get("valid.username"), Config.get("wrong.password")}};
    }
}
