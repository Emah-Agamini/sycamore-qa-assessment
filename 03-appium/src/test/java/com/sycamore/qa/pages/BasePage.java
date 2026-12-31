package com.sycamore.qa.pages;

import com.sycamore.qa.config.Config;
import io.appium.java_client.AppiumBy;
import io.appium.java_client.android.AndroidDriver;
import org.openqa.selenium.By;
import org.openqa.selenium.StaleElementReferenceException;
import org.openqa.selenium.WebDriverException;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.support.ui.WebDriverWait;

import java.time.Duration;
import java.util.List;

public abstract class BasePage {
    protected final AndroidDriver driver;
    private final WebDriverWait wait;

    protected BasePage(AndroidDriver driver) {
        this.driver = driver;
        this.wait = new WebDriverWait(driver,
                Duration.ofSeconds(Long.parseLong(Config.get("wait.seconds"))));
        this.wait.ignoring(StaleElementReferenceException.class);
    }

    /** Waits for an element by accessibility id, scrolling to it if needed. */
    protected WebElement visible(String id) {
        return wait.withMessage("Element not visible: " + id).until(d -> {
            List<WebElement> found = d.findElements(AppiumBy.accessibilityId(id));
            if (!found.isEmpty() && found.get(0).isDisplayed()) {
                return found.get(0);
            }
            scrollTo(id);
            return null;
        });
    }

    private void scrollTo(String id) {
        try {
            driver.findElement(AppiumBy.androidUIAutomator(
                    "new UiScrollable(new UiSelector().scrollable(true))"
                            + ".scrollIntoView(new UiSelector().description(\"" + id + "\"))"));
        } catch (WebDriverException ignored) {
            // Nothing to scroll yet; the wait tries again.
        }
    }

    protected void tap(String id) {
        visible(id).click();
    }

    protected void type(String id, String text) {
        visible(id).sendKeys(text);
        if (driver.isKeyboardShown()) {
            driver.hideKeyboard();
        }
    }

    /** Text of the message shown inside an error container. */
    protected String messageIn(String containerId) {
        visible(containerId);
        By text = By.className("android.widget.TextView");
        return wait.withMessage("No message inside: " + containerId).until(d -> {
            List<WebElement> found = d.findElement(AppiumBy.accessibilityId(containerId))
                    .findElements(text);
            return found.isEmpty() ? null : found.get(0).getText();
        });
    }
}
