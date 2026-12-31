package com.sycamore.qa.pages;

import io.appium.java_client.android.AndroidDriver;

public class CatalogPage extends BasePage {
    public CatalogPage(AndroidDriver driver) {
        super(driver);
    }

    public boolean isShown() {
        return visible("products screen").isDisplayed();
    }

    public void openFirstProduct() {
        tap("store item");
    }
}
